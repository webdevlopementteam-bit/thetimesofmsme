import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDb();
  return NextResponse.json({
    subscribers: db.subscribers || [],
    messages: db.messages || [],
  });
}

export async function DELETE(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");
  const db = await readDb();
  if (type === "message") {
    db.messages = (db.messages || []).filter((m) => m.id !== id);
  } else {
    db.subscribers = (db.subscribers || []).filter((s) => s.id !== id);
  }
  await writeDb(db);
  return NextResponse.json({ success: true });
}

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id, status } = await request.json();
  const db = await readDb();
  const idx = (db.messages || []).findIndex((m) => m.id === id);
  if (idx !== -1) {
    db.messages[idx].status = status || "read";
    await writeDb(db);
  }
  return NextResponse.json({ success: true });
}
