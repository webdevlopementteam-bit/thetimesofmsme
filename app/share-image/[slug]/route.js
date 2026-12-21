import fs from "fs/promises";
import path from "path";
import sharp from "sharp";
import { getArticleBySlug } from "@/lib/db";

export const dynamic = "force-dynamic";

// WhatsApp, Facebook, LinkedIn and X need a reasonably small JPEG/PNG. Article
// images can be AVIF, SVG, portrait or several MB, so convert them all here.
const WIDTH = 1200;
const HEIGHT = 630;
const PUBLIC_DIR = path.join(process.cwd(), "public");

async function loadImage(src) {
  if (src.startsWith("/")) {
    const file = path.join(PUBLIC_DIR, decodeURIComponent(src.split("?")[0]));
    if (!file.startsWith(PUBLIC_DIR + path.sep)) throw new Error("Bad path");
    return fs.readFile(file);
  }
  const res = await fetch(src, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Image responded ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

// Whole image in the middle, blurred copy filling the empty sides
async function render(input) {
  const source = await sharp(input).rotate().toBuffer();
  const front = await sharp(source)
    .resize(WIDTH, HEIGHT, { fit: "inside" })
    .png()
    .toBuffer();
  return sharp(source)
    .resize(WIDTH, HEIGHT, { fit: "cover" })
    .flatten({ background: "#ffffff" })
    .blur(30)
    .composite([{ input: front, gravity: "centre" }])
    .jpeg({ quality: 80 })
    .toBuffer();
}

const FALLBACK = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <g font-family="Times New Roman, Times, serif" font-weight="bold" text-anchor="middle">
    <text x="600" y="270" font-size="100" fill="#000000">THE TIMES OF</text>
    <text x="600" y="460" font-size="210" fill="#ec3535">MSME</text>
  </g>
</svg>`);

export async function GET(_request, { params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(decodeURIComponent(slug));
  if (!article || article.status !== "published") {
    return new Response("Not found", { status: 404 });
  }

  let image;
  let maxAge = 86400;
  try {
    image = await render(await loadImage(article.image || article.mobileImage));
  } catch (err) {
    console.error(`Share image for ${slug} failed:`, err.message);
    image = await sharp(FALLBACK).jpeg({ quality: 85 }).toBuffer();
    maxAge = 300;
  }
  return new Response(image, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": `public, max-age=${maxAge}`,
    },
  });
}
