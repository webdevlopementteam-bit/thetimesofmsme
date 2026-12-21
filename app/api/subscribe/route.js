import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const db = await readDb();
    const exists = db.subscribers.some(
      (s) => s.email.toLowerCase() === email
    );
    if (exists) {
      return NextResponse.json({
        message: "You are already subscribed to The Times of MSME!",
      });
    }

    db.subscribers.unshift({
      id: `sub-${Date.now()}`,
      email,
      plan: body?.plan || "Newsletter",
      createdAt: new Date().toISOString(),
    });
    await writeDb(db);

    return NextResponse.json({
      message: "Subscribed successfully! Welcome to The Times of MSME.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process subscription." },
      { status: 500 }
    );
  }
}
