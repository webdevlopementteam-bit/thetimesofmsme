import { NextResponse } from "next/server";
import { createReader, setReaderCookie } from "@/lib/readers";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim().slice(0, 80);
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "");

    let error = "";
    if (!name) error = "Please enter your name.";
    else if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      error = "Please enter a valid email address.";
    else if (password.length < 8 || password.length > 200)
      error = "Password must be between 8 and 200 characters.";
    if (error) return NextResponse.json({ error }, { status: 400 });

    const user = await createReader({ name, email, password });
    if (!user) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please login." },
        { status: 409 }
      );
    }
    return setReaderCookie(NextResponse.json({ success: true }), user);
  } catch (err) {
    console.error("Reader registration failed:", err);
    return NextResponse.json(
      { error: "Registration failed." },
      { status: 500 }
    );
  }
}
