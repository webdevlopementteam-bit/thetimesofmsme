import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { readDb, writeDb, slugify } from "@/lib/db";

function formatDisplayDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "Today";
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  const articles = [...db.articles].sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
  );
  return NextResponse.json({ articles });
}

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body?.title || "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Article title is required." },
        { status: 400 }
      );
    }

    const db = await readDb();
    let slug = slugify(body?.slug || title) || `article-${Date.now()}`;
    if (db.articles.some((a) => a.slug === slug)) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const publishedAt = body?.publishedAt
      ? new Date(body.publishedAt).toISOString()
      : new Date().toISOString();

    const newArticle = {
      id: `art-${Date.now()}`,
      slug,
      title,
      category: body?.category || "business",
      subcategory: body?.subcategory || "",
      author: String(body?.author || "Editorial Desk").trim(),
      publishedAt,
      displayDate: body?.displayDate || formatDisplayDate(publishedAt),
      image: String(body?.image || "").trim(),
      mobileImage: String(body?.mobileImage || "").trim(),
      excerpt: String(body?.excerpt || "").trim(),
      content: String(body?.content || `<p>${title}</p>`),
      status: body?.status === "draft" ? "draft" : "published",
      isBreaking: Boolean(body?.isBreaking),
      isFeatured: Boolean(body?.isFeatured),
      isPopular: Boolean(body?.isPopular),
      isExclusive: Boolean(body?.isExclusive),
      isEditorsPick: Boolean(body?.isEditorsPick),
      views: Number(body?.views || 0),
    };

    db.articles.unshift(newArticle);
    await writeDb(db);

    revalidatePath("/");
    revalidatePath(`/category/${newArticle.category}`);
    revalidatePath(`/${newArticle.slug}`);

    return NextResponse.json({ article: newArticle }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create article." },
      { status: 500 }
    );
  }
}
