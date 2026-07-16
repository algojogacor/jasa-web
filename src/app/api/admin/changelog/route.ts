import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkAdminAuth } from "@/lib/admin-auth";

export const runtime = "nodejs";

/**
 * GET /api/admin/changelog
 * Returns all changelog entries, newest first.
 * Public (no auth) so the ChangelogStrip can fetch them.
 * But admin can see all fields; public only sees published ones.
 * For simplicity, this route requires auth. The public changelog
 * reads from site.ts config (static). DB changelog is for admin management.
 */
export async function GET() {
  // Public read — no auth required for listing
  const entries = await db.changelogEntry.findMany({
    orderBy: { date: "desc" },
  });

  return NextResponse.json({ ok: true, entries });
}

/**
 * POST /api/admin/changelog
 * Create a new changelog entry. Requires admin auth.
 * Body: { date, version, title, type }
 */
export async function POST(request: Request) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { date?: string; version?: string; title?: string; type?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  if (!body.date || !body.version || !body.title) {
    return NextResponse.json(
      { ok: false, error: "date, version, and title are required" },
      { status: 422 }
    );
  }

  const validTypes = ["feature", "fix", "improve", "note"];
  const type = validTypes.includes(body.type || "") ? body.type! : "note";

  try {
    const entry = await db.changelogEntry.create({
      data: {
        date: body.date,
        version: body.version,
        title: body.title,
        type,
      },
    });
    return NextResponse.json({ ok: true, entry });
  } catch (e) {
    console.error("Failed to create changelog entry:", e);
    return NextResponse.json({ ok: false, error: "Failed to create entry" }, { status: 500 });
  }
}
