import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkAdminAuth } from "@/lib/admin-auth";

export const runtime = "nodejs";

/**
 * GET /api/admin/subscribers
 * Returns all subscribers, newest first.
 */
export async function GET() {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const subscribers = await db.subscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ ok: true, subscribers });
}
