import { NextResponse } from "next/server";
import { clearReaderCookie } from "@/lib/readers";

export async function POST() {
  return clearReaderCookie(NextResponse.json({ success: true }));
}
