import { NextResponse } from "next/server";
import { getReader } from "@/lib/readers";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ user: await getReader() });
}
