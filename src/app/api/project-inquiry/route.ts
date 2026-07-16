import { NextResponse } from "next/server";
import {
  buildProjectWhatsAppMessage,
  validateInquiry,
  type ProjectInquiryInput,
} from "@/lib/project-inquiry";
import { siteConfig } from "@/config/site";
import { db } from "@/lib/db";

export const runtime = "nodejs";

/**
 * POST /api/project-inquiry
 * Validates the project inquiry form, saves it to the database, and returns
 * a WhatsApp link pre-filled with the submitted data.
 *
 * The submission is stored in the ProjectSubmission table so the admin
 * dashboard can display it. The client also opens WhatsApp with a pre-filled
 * message for immediate contact.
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

  // Save to database
  try {
    await db.projectSubmission.create({
      data: {
        name: body.name,
        contact: body.contact,
        projectType: body.projectType || null,
        projectCondition: body.projectCondition || null,
        mainNeed: body.mainNeed || null,
        features: body.features || null,
        budget: body.budget || null,
        timeline: body.timeline || null,
        reference: body.reference || null,
        notes: body.notes || null,
      },
    });
  } catch (e) {
    // Log but don't fail the request — WhatsApp link still works
    console.error("Failed to save submission to DB:", e);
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
