import { projectFit } from "@/config/site";
import { Section, SectionHeader, MonoTag } from "./primitives";
import { Check, AlertTriangle, X } from "lucide-react";

/**
 * ProjectFit — three categories with clearly DIFFERENT visual treatments:
 *
 *   1. GOOD FIT        — light surface card, teal accent bar, Check icons.
 *   2. REQUIRES REVIEW — yellow-tinted card, AlertTriangle icons (caution).
 *   3. NOT ACCEPTED    — inverted ink background + cream text, coral X icons.
 *
 * Friendly but firm. The dark "NOT ACCEPTED" panel uses coral accents and a
 * coral offset shadow to read as a firm boundary, not an aggressive warning.
 */
export function ProjectFit() {
  return (
    <Section id="fit" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="FIT"
          number="S/12"
          title={
            <>
              IS THIS A{" "}
              <span className="text-[var(--coral)]">GOOD FIT?</span>
            </>
          }
          description="Tiga kategori. Jujur sejak awal supaya tidak buang waktu dua belah pihak. Kompleks tidak otomatis ditolak — tapi perlu ditinjau dulu."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
        <GoodFitPanel />
        <ReviewPanel />
        <NotAcceptedPanel />
      </div>
    </Section>
  );
}

/* ---------- 1. GOOD FIT — light card, teal accent ---------- */
function GoodFitPanel() {
  return (
    <article className="relative flex h-full flex-col overflow-hidden bg-[var(--surface)] nb-border-2 nb-shadow-sm">
      <div className="h-2 w-full" style={{ backgroundColor: "var(--teal)" }} aria-hidden />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center nb-border-2"
            style={{ backgroundColor: "var(--teal)" }}
            aria-hidden
          >
            <Check className="h-5 w-5 text-ink" strokeWidth={3} />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-extrabold uppercase leading-none tracking-tight text-ink">
              GOOD FIT
            </h3>
            <MonoTag color="teal">✓ YES</MonoTag>
          </div>
        </div>

        <ul className="flex flex-col gap-2.5">
          {projectFit.goodFit.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center"
                style={{ backgroundColor: "var(--teal)" }}
                aria-hidden
              >
                <Check className="h-3 w-3 text-ink" strokeWidth={4} />
              </span>
              <span className="text-sm leading-snug text-ink/85">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/* ---------- 2. REQUIRES REVIEW — yellow-tinted card ---------- */
function ReviewPanel() {
  return (
    <article
      className="relative flex h-full flex-col overflow-hidden nb-border-2 nb-shadow-sm"
      style={{
        backgroundColor: "color-mix(in srgb, var(--yellow) 30%, var(--surface))",
      }}
    >
      <div className="h-2 w-full" style={{ backgroundColor: "var(--yellow)" }} aria-hidden />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center bg-cream nb-border-2"
            aria-hidden
          >
            <AlertTriangle className="h-5 w-5 text-ink" strokeWidth={2.5} />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-extrabold uppercase leading-none tracking-tight text-ink">
              REQUIRES REVIEW
            </h3>
            <MonoTag color="yellow">⚠ REVIEW</MonoTag>
          </div>
        </div>

        <ul className="flex flex-col gap-2.5">
          {projectFit.requiresReview.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                strokeWidth={2.5}
                aria-hidden
              />
              <span className="text-sm leading-snug text-ink/85">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/* ---------- 3. NOT ACCEPTED — inverted ink bg, coral accents ---------- */
function NotAcceptedPanel() {
  return (
    <article className="relative flex h-full flex-col overflow-hidden bg-ink text-cream nb-border-2 nb-shadow-coral">
      <div className="h-2 w-full" style={{ backgroundColor: "var(--coral)" }} aria-hidden />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center nb-border-2"
            style={{ backgroundColor: "var(--coral)" }}
            aria-hidden
          >
            <X className="h-5 w-5 text-ink" strokeWidth={3} />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-lg font-extrabold uppercase leading-none tracking-tight text-cream">
              NOT ACCEPTED
            </h3>
            <MonoTag color="coral">✕ NO</MonoTag>
          </div>
        </div>

        <ul className="flex flex-col gap-2.5">
          {projectFit.notAccepted.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <X
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--coral)]"
                strokeWidth={3}
                aria-hidden
              />
              <span className="text-sm leading-snug text-cream/90">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ProjectFit;
