import { NextResponse } from "next/server";
import { setReaderCookie, verifyReader } from "@/lib/readers";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "").slice(0, 200);
    const user = await verifyReader(email, password);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }
    return setReaderCookie(NextResponse.json({ success: true }), user);
  } catch (err) {
    console.error("Reader login failed:", err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
