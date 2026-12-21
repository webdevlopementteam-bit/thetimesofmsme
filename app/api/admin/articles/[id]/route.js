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

export async function GET(_request, { params }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const db = await readDb();
  const article = db.articles.find((a) => a.id === id);
  if (!article) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ article });
}

export async function PUT(request, { params }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const db = await readDb();
    const idx = db.articles.findIndex((a) => a.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const prev = db.articles[idx];
    const nextTitle =
      body.title !== undefined ? String(body.title).trim() : prev.title;
    let nextSlug =
      body.slug !== undefined && body.slug !== prev.slug
        ? slugify(body.slug)
        : prev.slug;
    if (!nextSlug) nextSlug = prev.slug;
    if (
      nextSlug !== prev.slug &&
      db.articles.some((a, i) => i !== idx && a.slug === nextSlug)
    ) {
      nextSlug = `${nextSlug}-${Date.now().toString().slice(-4)}`;
    }

    const nextPublishedAt = body.publishedAt
      ? new Date(body.publishedAt).toISOString()
      : prev.publishedAt;

    const updated = {
      ...prev,
      ...body,
      id: prev.id,
      title: nextTitle,
      slug: nextSlug,
      image: body.image !== undefined ? String(body.image).trim() : prev.image,
      mobileImage:
        body.mobileImage !== undefined
          ? String(body.mobileImage).trim()
          : prev.mobileImage || "",
      publishedAt: nextPublishedAt,
      displayDate:
        body.displayDate ||
        (body.publishedAt ? formatDisplayDate(nextPublishedAt) : prev.displayDate),
    };

    // Articles from WordPress can be in several categories: swap only the main one
    if (prev.categories) {
      const main = [updated.category, updated.subcategory].filter(Boolean);
      updated.categories = [
        ...main,
        ...prev.categories.filter(
          (c) =>
            c !== prev.category && c !== prev.subcategory && !main.includes(c)
        ),
      ];
    }

    db.articles[idx] = updated;
    await writeDb(db);

    revalidatePath("/");
    revalidatePath(`/category/${updated.category}`);
    revalidatePath(`/${updated.slug}`);
    if (prev.slug !== updated.slug) {
      revalidatePath(`/${prev.slug}`);
    }

    return NextResponse.json({ article: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update article." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const db = await readDb();
  const prev = db.articles.find((a) => a.id === id);
  if (!prev) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  db.articles = db.articles.filter((a) => a.id !== id);
  await writeDb(db);

  revalidatePath("/");
  revalidatePath(`/category/${prev.category}`);

  return NextResponse.json({ success: true });
}
