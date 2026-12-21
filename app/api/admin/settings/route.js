import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  return NextResponse.json({ settings: db.settings });
}

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const db = await readDb();
    db.settings = {
      ...db.settings,
      ...body,
      socialLinks: {
        ...db.settings.socialLinks,
        ...(body.socialLinks || {}),
      },
      sections: {
        ...db.settings.sections,
        ...(body.sections || {}),
      },
    };
    await writeDb(db);
    revalidatePath("/");
    return NextResponse.json({ settings: db.settings });
  } catch {
    return NextResponse.json(
      { error: "Failed to save settings." },
      { status: 500 }
    );
  }
}
