import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkAdminAuth } from "@/lib/admin-auth";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

/**
 * POST /api/admin/notify
 * Generates notification email drafts for all confirmed subscribers.
 * Since we don't have an email sending service, this returns a list of
 * mailto links (BCC) that the admin can click to send via their email client.
 *
 * Body: { subject, body, changelogId? }
 * Returns: { mailtoLinks: string[], subscriberCount: number }
 */
export async function POST(request: Request) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { subject?: string; message?: string; changelogId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  if (!body.subject || !body.message) {
    return NextResponse.json(
      { ok: false, error: "subject and message are required" },
      { status: 422 }
    );
  }

  // Get all subscribers
  const subscribers = await db.subscriber.findMany({
    where: { confirmed: true },
    orderBy: { createdAt: "desc" },
  });

  if (subscribers.length === 0) {
    return NextResponse.json({
      ok: true,
      message: "Belum ada subscriber yang dikonfirmasi.",
      mailtoLinks: [],
      subscriberCount: 0,
    });
  }

  // Generate a BCC mailto link (batches of 50 to avoid URL length limits)
  const batchSize = 50;
  const mailtoLinks: string[] = [];
  for (let i = 0; i < subscribers.length; i += batchSize) {
    const batch = subscribers.slice(i, i + batchSize);
    const bcc = batch.map((s) => s.email).join(",");
    const link = `mailto:?bcc=${encodeURIComponent(bcc)}&subject=${encodeURIComponent(body.subject!)}&body=${encodeURIComponent(body.message!)}`;
    mailtoLinks.push(link);
  }

  // If changelogId provided, mark as notified
  if (body.changelogId) {
    try {
      await db.changelogEntry.update({
        where: { id: body.changelogId },
        data: { notified: true },
      });
    } catch {
      /* ignore */
    }
  }

  return NextResponse.json({
    ok: true,
    mailtoLinks,
    subscriberCount: subscribers.length,
    message: `${subscribers.length} subscriber akan dihubungi. Klik link email di bawah untuk mengirim.`,
  });
}
