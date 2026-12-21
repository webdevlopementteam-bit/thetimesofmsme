// Copies every published post of the WordPress site into data/db.json and
// downloads its images to public/uploads. Usage: npm run content:from-wordpress
// Safe to run again: only new posts, or posts changed on WordPress, are updated.
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { UPLOADS, backupDb, readJson, saveDb, DB_PATH } from "./content-lib.mjs";

const SITE = process.argv[2] || "https://www.thetimesofmsme.com";
const API = `${SITE}/wp-json/wp/v2`;
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…" };

const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e) => {
    if (e[0] !== "#") return NAMED[e.toLowerCase()] ?? all;
    return String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  });
const plain = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

async function getAll(resource, extra = "") {
  const items = [];
  for (let page = 1, pages = 1; page <= pages; page++) {
    const res = await fetch(`${API}/${resource}?per_page=50&page=${page}${extra}`, {
      signal: AbortSignal.timeout(60000),
    });
    if (!res.ok) throw new Error(`${resource} page ${page}: HTTP ${res.status}`);
    pages = Number(res.headers.get("x-wp-totalpages") || 1);
    items.push(...(await res.json()));
  }
  return items;
}

// ---- Images ----
const downloads = new Map(); // remote URL -> promise of local URL or null
const failed = new Set();

async function download(url) {
  const u = new URL(url);
  const m = u.pathname.match(/\/uploads\/(\d{4})\/(\d{2})\/([^/]+)$/);
  const own = u.hostname.replace(/^www\./, "") === new URL(SITE).hostname.replace(/^www\./, "");
  const file = decodeURIComponent(m ? m[3] : path.basename(u.pathname));
  const base = [own ? "" : u.hostname.replace(/^www\./, "").split(".")[0], m?.[1], m?.[2], file]
    .filter(Boolean)
    .join("-")
    .replace(/[^a-zA-Z0-9._-]/g, "_");
  const small = `${base}.webp`;
  for (const name of [base, small]) {
    if (fs.existsSync(path.join(UPLOADS, name))) return `/uploads/${name}`;
  }
  let res;
  for (let attempt = 1; ; attempt++) {
    try {
      res = await fetch(url, { signal: AbortSignal.timeout(45000) });
      break;
    } catch (err) {
      if (attempt === 3) return null;
    }
  }
  if (!res.ok) return null;
  let data = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(data).metadata().catch(() => null);
  if (!meta) return null; // not an image, e.g. an HTML error page
  let name = base;
  // Multi-MB originals would make listing pages very slow
  if (data.length > 400 * 1024 && meta.format !== "gif") {
    const webp = await sharp(data)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toBuffer();
    if (webp.length < data.length) [data, name] = [webp, small];
  }
  const dest = path.join(UPLOADS, name);
  fs.writeFileSync(`${dest}.part`, data);
  fs.renameSync(`${dest}.part`, dest);
  return `/uploads/${name}`;
}

const once = (url) => {
  if (!downloads.has(url)) downloads.set(url, download(url));
  return downloads.get(url);
};

// Prefers the full picture over WordPress' resized "-300x150" copy
async function localImage(url) {
  const original = url.replace(/-\d+x\d+(\.[a-z]+)$/i, "$1");
  const local = (await once(original)) || (original !== url ? await once(url) : null);
  if (!local) failed.add(url);
  return local;
}

const isFile = (url) => /\/wp-content\/uploads\/.+\.(png|jpe?g|webp|gif|avif)$/i.test(url);

async function localizeContent(html) {
  let out = "";
  let last = 0;
  // An <img>, together with the link around it if there is one
  for (const m of html.matchAll(/(<a\s[^>]*>\s*)?(<img\s[^>]*>)/gi)) {
    let [all, link = "", img] = m;
    const src = img.match(/\ssrc=["']([^"']+)["']/i)?.[1];
    const local = src && (await localImage(decode(src)));
    if (local) {
      img = img
        .replace(/\s(srcset|sizes)=("[^"]*"|'[^']*')/gi, "")
        .replace(/(\ssrc=)["'][^"']+["']/i, `$1"${local}"`);
      // Links to the picture or its WordPress attachment page open our copy
      const href = link.match(/href=["']([^"']+)["']/i)?.[1];
      if (href && (isFile(href) || href.includes("thetimesofmsme.com/"))) {
        link = link.replace(/href=["'][^"']+["']/i, `href="${local}"`);
      }
    }
    out += html.slice(last, m.index) + link + img;
    last = m.index + all.length;
  }
  return (out + html.slice(last)).trim();
}

async function pool(items, size, fn) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i]);
      }
    })
  );
  return results;
}

// ---- Categories ----
function mergeCategories(db, wpCats) {
  const byId = new Map(wpCats.map((c) => [c.id, c]));
  const root = (c) => (byId.get(c.parent) ? root(byId.get(c.parent)) : c);
  const used = wpCats.filter(
    (c) => c.slug !== "featured" && (c.count > 0 || wpCats.some((k) => k.parent === c.id))
  );
  for (const c of used.filter((c) => !c.parent)) {
    if (db.categories.some((x) => x.slug === c.slug)) continue;
    db.categories.push({
      id: `cat-${c.slug}`,
      name: decode(c.name),
      slug: c.slug,
      description: plain(c.description || ""),
      showInNav: false,
      order: db.categories.length + 1,
      subcategories: [],
    });
  }
  for (const c of used.filter((c) => c.parent)) {
    const top = db.categories.find((x) => x.slug === root(c).slug);
    top.subcategories ||= [];
    if (!top.subcategories.some((s) => s.slug === c.slug)) {
      top.subcategories.push({ name: decode(c.name), slug: c.slug });
    }
  }
  return byId;
}

function categoriesOf(post, byId, db) {
  const slugs = [];
  for (const id of post.categories) {
    for (let c = byId.get(id); c; c = byId.get(c.parent)) {
      if (c.slug !== "featured" && !slugs.includes(c.slug)) slugs.push(c.slug);
    }
  }
  const tops = db.categories.filter((c) => slugs.includes(c.slug));
  const first = (list) => [...list].sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug))[0];
  const main = first(tops.filter((c) => c.showInNav)) || first(tops) || db.categories[0];
  const sub = first((main.subcategories || []).filter((s) => slugs.includes(s.slug)));
  return { category: main.slug, subcategory: sub?.slug || "", categories: slugs };
}

// ---- Main ----
const [posts, wpCats, wpTags] = await Promise.all([
  getAll("posts", "&_embed=wp:featuredmedia"),
  getAll("categories"),
  getAll("tags"),
]);
console.log(`WordPress: ${posts.length} posts`);
fs.mkdirSync(UPLOADS, { recursive: true });

const work = readJson(DB_PATH);
const byId = mergeCategories(work, wpCats);
const tagName = new Map(wpTags.map((t) => [t.id, decode(t.name)]));
const same = (a, b) => a.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") === b.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
let unchanged = 0;

const imported = await pool(posts, 5, async (post) => {
  const slug = decodeURIComponent(post.slug);
  const title = plain(post.title.rendered);
  const old =
    work.articles.find((a) => a.wpId === post.id) ||
    work.articles.find((a) => !a.wpId && a.slug === slug) ||
    work.articles.find((a) => !a.wpId && same(a.title, title));
  if (old?.wpId && old.wpModified === post.modified_gmt) {
    unchanged++;
    return null;
  }
  const featured = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const [image, content] = await Promise.all([
    featured ? localImage(featured) : "",
    localizeContent(post.content.rendered),
  ]);
  return {
    id: old?.id || `wp-${post.id}`,
    wpId: post.id,
    wpModified: post.modified_gmt,
    slug,
    title,
    ...categoriesOf(post, byId, work),
    tags: post.tags.map((id) => tagName.get(id)).filter(Boolean),
    author: old?.author || "Editorial Desk",
    publishedAt: new Date(`${post.date_gmt}Z`).toISOString(),
    displayDate: new Date(`${post.date}Z`).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }),
    image: image || "",
    mobileImage: "",
    excerpt: plain(post.excerpt.rendered).replace(/\s*\[…\]$/, "…"),
    content,
    status: "published",
    isBreaking: Boolean(old?.isBreaking),
    isFeatured: post.categories.some((id) => byId.get(id)?.slug === "featured"),
    isPopular: Boolean(old?.isPopular),
    isExclusive: Boolean(old?.isExclusive),
    // Picks always come before newer posts in "Fresh stories"
    isEditorsPick: old?.wpId ? old.isEditorsPick : false,
    views: old?.views || 0,
  };
});

const settings = {};
for (const key of ["logoUrl", "magazinePromoImage"]) {
  const url = work.settings[key];
  if (/^https?:/.test(url || "")) settings[key] = (await localImage(url)) || url;
}

// Re-read so nothing saved by the site during the downloads is lost
const backup = backupDb();
const db = readJson(DB_PATH);
mergeCategories(db, wpCats);
Object.assign(db.settings, settings);
const fresh = imported.filter(Boolean);
const ids = new Map(fresh.map((a) => [a.id, a]));
db.articles = [
  ...db.articles.map((a) => ids.get(a.id) || a),
  ...fresh.filter((a) => !db.articles.some((x) => x.id === a.id)),
].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
saveDb(db);

console.log(`Imported/updated ${fresh.length}, unchanged ${unchanged}. Backup: ${backup}`);
const extra = db.articles.filter((a) => !a.wpId);
if (extra.length) console.log("Not on WordPress:\n" + extra.map((a) => `  ${a.id} [${a.status}] ${a.title}`).join("\n"));
if (failed.size) console.log("Images that could not be downloaded:\n" + [...failed].map((u) => "  " + u).join("\n"));
