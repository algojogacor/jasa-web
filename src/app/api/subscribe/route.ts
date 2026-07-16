import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";

/**
 * POST /api/subscribe
 * Saves an email subscriber to the database.
 * Returns whether this is a new subscription or an existing one.
 */
export async function POST(request: Request) {
  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const email = body.email?.trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Email tidak valid." },
      { status: 422 }
    );
  }

  try {
    // Check if already subscribed
    const existing = await db.subscriber.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({
        ok: true,
        message: "Email sudah terdaftar. Terima kasih!",
        isNew: false,
      });
    }

    await db.subscriber.create({ data: { email } });

    return NextResponse.json({
      ok: true,
      message: "Berhasil berlangganan! Konfirmasi via email untuk aktif.",
      isNew: true,
    });
  } catch (e) {
    console.error("Failed to save subscriber:", e);
    return NextResponse.json(
      { ok: false, error: "Gagal menyimpan. Coba lagi." },
      { status: 500 }
    );
  }
}
