import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  ensureUploadDir();
  const files = fs
    .readdirSync(UPLOAD_DIR)
    .filter((f) => /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f))
    .map((name) => {
      const stat = fs.statSync(path.join(UPLOAD_DIR, name));
      return {
        name,
        url: `/uploads/${name}`,
        size: stat.size,
        createdAt: stat.mtime.toISOString(),
      };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return NextResponse.json({ files });
}

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    ensureUploadDir();
    const formData = await request.formData();
    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const dest = path.join(UPLOAD_DIR, safeName);
    fs.writeFileSync(dest, buffer);

    return NextResponse.json({
      url: `/uploads/${safeName}`,
      name: safeName,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to upload image." },
      { status: 500 }
    );
  }
}
