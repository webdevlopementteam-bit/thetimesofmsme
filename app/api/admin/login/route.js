import { NextResponse } from "next/server";
import {
  createSessionToken,
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  getSessionCookieName,
} from "@/lib/auth";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPassword = String(password || "");

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Admin login is not configured on this server." },
        { status: 503 }
      );
    }

    if (
      cleanEmail !== ADMIN_EMAIL.toLowerCase() ||
      cleanPassword !== ADMIN_PASSWORD
    ) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(cleanEmail);
    const res = NextResponse.json({ success: true, email: cleanEmail });
    res.cookies.set(getSessionCookieName(), token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
