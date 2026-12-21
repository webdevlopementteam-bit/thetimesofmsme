import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const subject = String(body?.subject || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const db = await readDb();
    db.messages.unshift({
      id: `msg-${Date.now()}`,
      name,
      email,
      subject: subject || "General Inquiry",
      message,
      createdAt: new Date().toISOString(),
      status: "unread",
    });
    await writeDb(db);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to save message." },
      { status: 500 }
    );
  }
}
