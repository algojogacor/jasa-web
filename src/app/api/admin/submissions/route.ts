import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkAdminAuth } from "@/lib/admin-auth";

export const runtime = "nodejs";

/**
 * GET /api/admin/submissions
 * Returns all project brief submissions, newest first.
 * Optional query: ?status=new|read|contacted|archived
 */
export async function GET(request: Request) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const where = status ? { status } : {};
  const submissions = await db.projectSubmission.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ ok: true, submissions });
}

/**
 * PATCH /api/admin/submissions/[id]
 * Update submission status (handled in dynamic route).
 */
