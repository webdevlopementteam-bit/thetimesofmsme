import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDb } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await readDb();
  const payload = JSON.stringify(db, null, 2);
  const stamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(payload, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="thetimesofmsme-db-${stamp}.json"`,
    },
  });
}
