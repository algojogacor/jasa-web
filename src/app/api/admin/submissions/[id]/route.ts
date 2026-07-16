import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkAdminAuth } from "@/lib/admin-auth";

export const runtime = "nodejs";

/**
 * PATCH /api/admin/submissions/[id]
 * Update a submission's status.
 * Body: { status: "new" | "read" | "contacted" | "archived" }
 */
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  let body: { status?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  const validStatuses = ["new", "read", "contacted", "archived"];
  if (!body.status || !validStatuses.includes(body.status)) {
    return NextResponse.json(
      { ok: false, error: "Invalid status. Must be one of: " + validStatuses.join(", ") },
      { status: 422 }
    );
  }

  try {
    const updated = await db.projectSubmission.update({
      where: { id },
      data: { status: body.status },
    });
    return NextResponse.json({ ok: true, submission: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Submission not found" }, { status: 404 });
  }
}

/**
 * DELETE /api/admin/submissions/[id]
 * Delete a submission.
 */
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await db.projectSubmission.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Submission not found" }, { status: 404 });
  }
}
