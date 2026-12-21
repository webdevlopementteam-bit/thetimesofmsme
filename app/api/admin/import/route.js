import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    let incoming;
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      const fd = await request.formData();
      const file = fd.get("file");
      if (!file || typeof file === "string") {
        return NextResponse.json(
          { error: "Please select a .json database file." },
          { status: 400 }
        );
      }
      const text = await file.text();
      incoming = JSON.parse(text);
    } else {
      incoming = await request.json();
    }

    if (
      !incoming ||
      typeof incoming !== "object" ||
      !Array.isArray(incoming.articles) ||
      !Array.isArray(incoming.categories) ||
      !incoming.settings
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid database format. File must contain articles, categories, and settings.",
        },
        { status: 400 }
      );
    }

    // Save automatic safety backup before overwriting
    const backupsDir = path.join(process.cwd(), "data", "backups");
    if (!fs.existsSync(backupsDir)) {
      fs.mkdirSync(backupsDir, { recursive: true });
    }
    const currentDb = await readDb();
    fs.writeFileSync(
      path.join(backupsDir, `db-pre-import-${Date.now()}.json`),
      JSON.stringify(currentDb, null, 2),
      "utf8"
    );

    const normalized = {
      settings: incoming.settings,
      categories: incoming.categories,
      articles: incoming.articles,
      subscribers: Array.isArray(incoming.subscribers)
        ? incoming.subscribers
        : [],
      messages: Array.isArray(incoming.messages) ? incoming.messages : [],
    };

    await writeDb(normalized);
    revalidatePath("/", "layout");

    return NextResponse.json({
      success: true,
      counts: {
        articles: normalized.articles.length,
        categories: normalized.categories.length,
        subscribers: normalized.subscribers.length,
        messages: normalized.messages.length,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to parse or import database JSON." },
      { status: 400 }
    );
  }
}
