import fs from "fs";
import path from "path";
import {
  INITIAL_ARTICLES,
  INITIAL_CATEGORIES,
  INITIAL_MESSAGES,
  INITIAL_SETTINGS,
  INITIAL_SUBSCRIBERS,
} from "@/data/seed";
import { getMongoDb, isMongoEnabled } from "@/lib/mongo";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

function ensureDbFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial = {
      settings: INITIAL_SETTINGS,
      categories: INITIAL_CATEGORIES,
      articles: INITIAL_ARTICLES,
      subscribers: INITIAL_SUBSCRIBERS,
      messages: INITIAL_MESSAGES,
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
  }
}

function readJsonDb() {
  ensureDbFile();
  const raw = fs.readFileSync(DB_PATH, "utf8");
  return JSON.parse(raw);
}

function writeJsonDb(data) {
  ensureDbFile();
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmpPath, DB_PATH);
  return data;
}

async function replaceCollection(db, name, docs) {
  const col = db.collection(name);
  await col.deleteMany({});
  if (Array.isArray(docs) && docs.length > 0) {
    await col.insertMany(docs.map((d) => ({ ...d })));
  }
}

async function ensureMongoSeeded(db) {
  if (globalThis._ttmMongoSeeded) return;
  const [settingsDoc, artCount] = await Promise.all([
    db.collection("settings").findOne({ _id: "site_settings" }),
    db.collection("articles").countDocuments(),
  ]);
  if (!settingsDoc && artCount === 0) {
    await db.collection("settings").replaceOne(
      { _id: "site_settings" },
      { _id: "site_settings", ...INITIAL_SETTINGS },
      { upsert: true }
    );
    await replaceCollection(db, "categories", INITIAL_CATEGORIES);
    await replaceCollection(db, "articles", INITIAL_ARTICLES);
    await replaceCollection(db, "subscribers", INITIAL_SUBSCRIBERS);
    await replaceCollection(db, "messages", INITIAL_MESSAGES);
  }
  globalThis._ttmMongoSeeded = true;
}

export async function readDb() {
  if (!isMongoEnabled()) {
    return readJsonDb();
  }
  const db = await getMongoDb();
  await ensureMongoSeeded(db);

  const [settingsDoc, categories, articles, subscribers, messages] =
    await Promise.all([
      db.collection("settings").findOne({ _id: "site_settings" }),
      db.collection("categories").find({}, { projection: { _id: 0 } }).toArray(),
      db.collection("articles").find({}, { projection: { _id: 0 } }).toArray(),
      db.collection("subscribers").find({}, { projection: { _id: 0 } }).toArray(),
      db.collection("messages").find({}, { projection: { _id: 0 } }).toArray(),
    ]);

  let settings = INITIAL_SETTINGS;
  if (settingsDoc) {
    const { _id, ...rest } = settingsDoc;
    settings = rest;
  }

  return {
    settings,
    categories,
    articles,
    subscribers,
    messages,
  };
}

export async function writeDb(data) {
  if (!isMongoEnabled()) {
    return writeJsonDb(data);
  }
  const db = await getMongoDb();
  await db.collection("settings").replaceOne(
    { _id: "site_settings" },
    { _id: "site_settings", ...(data.settings || INITIAL_SETTINGS) },
    { upsert: true }
  );
  await Promise.all([
    replaceCollection(db, "categories", data.categories || []),
    replaceCollection(db, "articles", data.articles || []),
    replaceCollection(db, "subscribers", data.subscribers || []),
    replaceCollection(db, "messages", data.messages || []),
  ]);
  globalThis._ttmMongoSeeded = true;
  return data;
}

export const RESERVED_SLUGS = new Set([
  "about",
  "admin",
  "api",
  "article",
  "category",
  "contact",
  "login",
  "plans",
  "register",
  "search",
  "share-image",
  "uploads",
]);

export function slugify(text) {
  const base = String(text || "")
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 110);
  return RESERVED_SLUGS.has(base) ? `${base}-post` : base;
}

export function inCategory(article, slug) {
  return (
    article.category === slug ||
    article.subcategory === slug ||
    (article.categories || []).includes(slug)
  );
}

// Without the article text: these lists are sent to the browser on every page
export async function getPublishedArticles() {
  if (isMongoEnabled()) {
    const db = await getMongoDb();
    await ensureMongoSeeded(db);
    return db
      .collection("articles")
      .find(
        { status: "published" },
        { projection: { _id: 0, content: 0 } }
      )
      .sort({ publishedAt: -1 })
      .toArray();
  }
  const db = readJsonDb();
  return db.articles
    .filter((a) => a.status === "published")
    .map(({ content, ...article }) => article)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export async function getArticleBySlug(slug) {
  if (isMongoEnabled()) {
    const db = await getMongoDb();
    await ensureMongoSeeded(db);
    return db
      .collection("articles")
      .findOne({ slug }, { projection: { _id: 0 } });
  }
  const db = readJsonDb();
  return db.articles.find((a) => a.slug === slug) || null;
}

export async function getArticlesByCategory(catSlug) {
  const articles = await getPublishedArticles();
  if (catSlug === "breaking") return articles.filter((a) => a.isBreaking);
  if (catSlug === "exclusive") return articles.filter((a) => a.isExclusive);
  return articles.filter((a) => inCategory(a, catSlug));
}

export async function getCategoryBySlug(slug) {
  const db = await readDb();
  for (const cat of db.categories) {
    if (cat.slug === slug) return cat;
    const sub = (cat.subcategories || []).find((s) => s.slug === slug);
    if (sub) return { ...sub, parent: cat };
  }
  if (slug === "breaking") {
    return {
      name: "Breaking News",
      slug: "breaking",
      description: "Latest breaking stories across India and global business.",
    };
  }
  if (slug === "exclusive") {
    return {
      name: "Exclusive Content",
      slug: "exclusive",
      description: "Special reports, reviews, and curated editorial features.",
    };
  }
  return null;
}

export function getCategoryName(slug, categories) {
  if (!slug) return "Business";
  const list = categories || [];
  for (const c of list) {
    if (c.slug === slug) return c.name;
    const sub = (c.subcategories || []).find((s) => s.slug === slug);
    if (sub) return sub.name;
  }
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}
