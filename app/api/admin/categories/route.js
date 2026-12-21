import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { readDb, writeDb, slugify } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  return NextResponse.json({ categories: db.categories });
}

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    if (!name) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }
    const db = await readDb();
    const slug = slugify(body?.slug || name);
    if (db.categories.some((c) => c.slug === slug)) {
      return NextResponse.json(
        { error: "A category with this slug already exists." },
        { status: 409 }
      );
    }
    const newCat = {
      id: `cat-${Date.now()}`,
      name,
      slug,
      description: String(body?.description || "").trim(),
      showInNav: body?.showInNav !== false,
      order: db.categories.length + 1,
      subcategories: Array.isArray(body?.subcategories)
        ? body.subcategories
        : [],
    };
    db.categories.push(newCat);
    await writeDb(db);
    revalidatePath("/");
    return NextResponse.json({ category: newCat }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add category." },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const db = await readDb();
    const idx = db.categories.findIndex((c) => c.id === body?.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    db.categories[idx] = {
      ...db.categories[idx],
      ...body,
      slug: body.slug ? slugify(body.slug) : db.categories[idx].slug,
    };
    await writeDb(db);
    revalidatePath("/");
    return NextResponse.json({ category: db.categories[idx] });
  } catch {
    return NextResponse.json(
      { error: "Failed to update category." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const db = await readDb();
  db.categories = db.categories.filter((c) => c.id !== id);
  await writeDb(db);
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
