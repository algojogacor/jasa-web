"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2, AlertCircle, ExternalLink } from "lucide-react";
import { projectForm, siteConfig } from "@/config/site";
import { Section, SectionHeader, MonoTag } from "./primitives";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export function ProjectForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});
    setServerError("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      contact: String(formData.get("contact") || ""),
      projectType: String(formData.get("projectType") || ""),
      projectCondition: String(formData.get("projectCondition") || ""),
      mainNeed: String(formData.get("mainNeed") || ""),
      features: String(formData.get("features") || ""),
      budget: String(formData.get("budget") || ""),
      timeline: String(formData.get("timeline") || ""),
      reference: String(formData.get("reference") || ""),
      notes: String(formData.get("notes") || ""),
      website: String(formData.get("website") || ""), // honeypot
    };

    try {
      const res = await fetch("/api/project-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Terjadi kesalahan. Coba lagi.");
        return;
      }
      setWhatsappUrl(data.whatsappUrl);
      setStatus("success");
    } catch {
      setStatus("error");
      setServerError("Tidak dapat terhubung. Coba lagi atau hubungi langsung via WhatsApp.");
    }
  }

  return (
    <Section id="start-project" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="PROJECT BRIEF"
          number="S/15"
          title={
            <>
              CERITAKAN <br className="hidden sm:block" />
              <span className="text-[var(--cobalt)]">PROYEKMU.</span>
            </>
          }
          description="Isi sebanyak yang kamu tahu. Hanya nama, kontak, dan kebutuhan utama yang wajib. Sisanya opsional."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
        {/* Form card */}
        <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg p-6 sm:p-8">
          {status === "success" ? (
            <SuccessState whatsappUrl={whatsappUrl} onReset={() => setStatus("idle")} />
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Honeypot (hidden from users) */}
              <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  label="Nama"
                  required
                  name="name"
                  error={errors.name}
                  placeholder="Nama kamu"
                />
                <Field
                  label="WhatsApp atau email"
                  required
                  name="contact"
                  error={errors.contact}
                  placeholder="08xx atau kamu@email.com"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SelectField
                  label="Jenis proyek"
                  name="projectType"
                  options={projectForm.projectTypeOptions}
                  placeholder="Pilih jenis proyek"
                />
                <SelectField
                  label="Kondisi proyek saat ini"
                  name="projectCondition"
                  options={[
                    "Belum ada / mulai dari nol",
                    "Sudah ada website / sistem",
                    "Punya source code dari developer lain",
                    "Punya proyek dari AI builder",
                    "Belum tahu",
                  ]}
                  placeholder="Pilih kondisi"
                />
              </div>

              <TextAreaField
                label="Kebutuhan utama"
                required
                name="mainNeed"
                error={errors.mainNeed}
                placeholder="Ceritakan singkat apa yang ingin dibuat atau diselesaikan..."
                rows={4}
              />

              <TextAreaField
                label="Fitur yang diinginkan"
                name="features"
                placeholder="Daftar fitur utama, jika sudah tahu."
                rows={3}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SelectField
                  label="Perkiraan anggaran"
                  name="budget"
                  options={projectForm.budgetOptions}
                  placeholder="Pilih anggaran"
                />
                <SelectField
                  label="Target waktu"
                  name="timeline"
                  options={projectForm.timelineOptions}
                  placeholder="Pilih target"
                />
              </div>

              <Field
                label="Reference link"
                name="reference"
                placeholder="https://... (opsional)"
              />

              <TextAreaField
                label="Catatan tambahan"
                name="notes"
                placeholder="Apa pun yang perlu saya tahu."
                rows={3}
              />

              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 bg-[var(--coral)] p-3 nb-border-2 nb-shadow-sm"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                  <p className="text-sm font-semibold">{serverError}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 bg-ink px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm disabled:cursor-not-allowed disabled:opacity-60 sm:text-lg"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                      Menyiapkan...
                    </>
                  ) : (
                    <>
                      KIRIM PROJECT BRIEF <ArrowUpRight className="h-5 w-5" aria-hidden />
                    </>
                  )}
                </button>
                <p className="font-mono-label text-xs text-ink/60">
                  * wajib diisi
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Side info */}
        <aside className="flex flex-col gap-4">
          <div className="bg-ink p-5 nb-border-2 nb-shadow-sm text-cream">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
              Cara kerja
            </p>
            <ol className="mt-3 space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="font-mono-label font-bold text-[var(--yellow)]">01</span>
                <span>Isi brief di samping.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-mono-label font-bold text-[var(--yellow)]">02</span>
                <span>Lanjutkan ke WhatsApp dengan pesan otomatis.</span>
              </li>
              <li className="flex gap-2">
                <span className="font-mono-label font-bold text-[var(--yellow)]">03</span>
                <span>Kita bahas ruang lingkup & timeline.</span>
              </li>
            </ol>
          </div>

          <div className="bg-[var(--yellow)] p-5 nb-border-2 nb-shadow-sm">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/70">
              Atau langsung
            </p>
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-display text-lg font-bold uppercase text-ink nb-underline"
            >
              Chat WhatsApp <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
            <p className="mt-2 font-mono-label text-xs text-ink/70">
              {siteConfig.contact.whatsappDisplay}
            </p>
          </div>

          <div className="bg-[var(--surface)] p-5 nb-border-2 nb-shadow-sm">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
              Catatan
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink/70">
              Brief dikirim melalui WhatsApp. Tidak ada penyimpanan data di server sampai
              proyek disepakati.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

/* ---------------- Field components ---------------- */
function Field({
  label,
  name,
  required,
  error,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
        {label} {required && <span className="text-[var(--coral)]">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        required={required}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "h-12 bg-cream px-3 font-sans text-base nb-border-2 nb-shadow-sm transition-all placeholder:text-ink/40 focus:nb-shadow focus:-translate-x-0.5 focus:-translate-y-0.5",
          error && "border-[var(--coral)] bg-[var(--coral)]/10"
        )}
      />
      {error && (
        <p id={`${name}-error`} role="alert" className="font-mono-label text-xs font-semibold text-[var(--coral)]">
          {error}
        </p>
      )}
    </div>
  );
}

function TextAreaField({
  label,
  name,
  required,
  error,
  placeholder,
  rows = 3,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
        {label} {required && <span className="text-[var(--coral)]">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        required={required}
        placeholder={placeholder}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "bg-cream p-3 font-sans text-base nb-border-2 nb-shadow-sm transition-all placeholder:text-ink/40 focus:nb-shadow focus:-translate-x-0.5 focus:-translate-y-0.5 resize-y",
          error && "border-[var(--coral)] bg-[var(--coral)]/10"
        )}
      />
      {error && (
        <p id={`${name}-error`} role="alert" className="font-mono-label text-xs font-semibold text-[var(--coral)]">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  placeholder,
}: {
  label: string;
  name: string;
  options: readonly string[];
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="h-12 bg-cream px-3 font-sans text-base nb-border-2 nb-shadow-sm transition-all focus:nb-shadow focus:-translate-x-0.5 focus:-translate-y-0.5"
      >
        <option value="" disabled>
          {placeholder || "Pilih..."}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function SuccessState({ whatsappUrl, onReset }: { whatsappUrl: string; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-5 py-8 text-center">
      <span className="grid h-16 w-16 place-items-center bg-[var(--teal)] nb-border-4 nb-shadow nb-pressable-sm">
        <Check className="h-8 w-8" aria-hidden />
      </span>
      <div>
        <h3 className="font-display text-2xl font-black uppercase sm:text-3xl">Brief siap!</h3>
        <p className="mt-2 max-w-md text-sm text-ink/70">
          Lanjutkan ke WhatsApp untuk mengirimkannya. Pesan sudah diisi otomatis dari data
          yang kamu masukkan.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-ink px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm"
        >
          BUKA WHATSAPP <ArrowUpRight className="h-5 w-5" aria-hidden />
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 bg-cream px-5 py-4 font-display text-base font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow nb-pressable-sm"
        >
          Isi ulang
        </button>
      </div>
    </div>
  );
}
