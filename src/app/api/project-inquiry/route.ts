import { NextResponse } from "next/server";
import {
  buildProjectWhatsAppMessage,
  validateInquiry,
  type ProjectInquiryInput,
} from "@/lib/project-inquiry";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

/**
 * POST /api/project-inquiry
 * Validates the project inquiry form and returns a WhatsApp link
 * pre-filled with the submitted data.
 *
 * No backend email/database is configured by default — the client
 * opens WhatsApp with a pre-filled message. This avoids faking a
 * successful submission.
 */
export async function POST(request: Request) {
  let body: ProjectInquiryInput;
  try {
    body = (await request.json()) as ProjectInquiryInput;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const errors = validateInquiry(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Validasi gagal.", fieldErrors: errors },
      { status: 422 }
    );
  }

  const message = buildProjectWhatsAppMessage(body);
  const waBase = siteConfig.contact.whatsappLink || "https://wa.me/6281234567890";
  const whatsappUrl = `${waBase}?text=${encodeURIComponent(message)}`;

  return NextResponse.json({
    ok: true,
    whatsappUrl,
    message: "Brief kamu siap. Lanjutkan ke WhatsApp untuk mengirimkannya.",
  });
}
