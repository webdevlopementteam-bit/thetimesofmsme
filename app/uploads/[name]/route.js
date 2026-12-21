import fs from "fs/promises";
import path from "path";

// `next start` only serves public/ files that existed when the server started,
// so images uploaded from the admin panel afterwards are served from here.
const TYPES = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  svg: "image/svg+xml",
};

export async function GET(_request, { params }) {
  const { name } = await params;
  const type = TYPES[name.split(".").pop().toLowerCase()];
  if (!type || !/^[a-zA-Z0-9._-]+$/.test(name)) {
    return new Response("Not found", { status: 404 });
  }
  try {
    const file = await fs.readFile(
      path.join(process.cwd(), "public", "uploads", name)
    );
    return new Response(file, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=86400",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "script-src 'none'",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
