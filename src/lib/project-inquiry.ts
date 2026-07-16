import { siteConfig } from "@/config/site";

export type ProjectInquiryInput = {
  name: string;
  contact: string;
  projectType?: string;
  projectCondition?: string;
  mainNeed?: string;
  features?: string;
  budget?: string;
  timeline?: string;
  reference?: string;
  notes?: string;
  /** honeypot field — should be empty */
  website?: string;
};

/** Build a WhatsApp message from the form submission. */
export function buildProjectWhatsAppMessage(input: ProjectInquiryInput): string {
  const lines: string[] = [];
  lines.push("Halo Arya, saya ingin membahas proyek.");
  lines.push("");
  lines.push(`Nama: ${input.name}`);
  lines.push(`Kontak: ${input.contact}`);
  if (input.projectType) lines.push(`Jenis proyek: ${input.projectType}`);
  if (input.projectCondition) lines.push(`Kondisi saat ini: ${input.projectCondition}`);
  if (input.mainNeed) lines.push(`Kebutuhan utama: ${input.mainNeed}`);
  if (input.features) lines.push(`Fitur: ${input.features}`);
  if (input.budget) lines.push(`Anggaran: ${input.budget}`);
  if (input.timeline) lines.push(`Target waktu: ${input.timeline}`);
  if (input.reference) lines.push(`Referensi: ${input.reference}`);
  if (input.notes) lines.push(`Catatan: ${input.notes}`);
  return lines.join("\n");
}

/** Build a mailto link as an alternative. */
export function buildProjectMailto(input: ProjectInquiryInput): string {
  const subject = `Project Inquiry — ${input.name}`;
  const body = buildProjectWhatsAppMessage(input);
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/** Validate required fields. Returns map of field -> error message. */
export function validateInquiry(input: ProjectInquiryInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Nama minimal 2 karakter.";
  }
  if (!input.contact || input.contact.trim().length < 5) {
    errors.contact = "WhatsApp atau email wajib diisi.";
  } else {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.contact);
    const isPhone = /^[0-9+\-\s()]{7,}$/.test(input.contact);
    if (!isEmail && !isPhone) {
      errors.contact = "Masukkan WhatsApp atau email yang valid.";
    }
  }
  if (!input.mainNeed || input.mainNeed.trim().length < 10) {
    errors.mainNeed = "Ceritakan kebutuhan utama minimal 10 karakter.";
  }
  // honeypot
  if (input.website && input.website.trim().length > 0) {
    errors._honeypot = "Spam terdeteksi.";
  }
  return errors;
}
