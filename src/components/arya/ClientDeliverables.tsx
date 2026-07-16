import { clientDeliverables, deliverablesNote } from "@/config/site";
import { Section, SectionHeader, DecorativeShape } from "./primitives";
import { Check } from "lucide-react";

/**
 * ClientDeliverables — project delivery spec-sheet layout.
 * Technical-document-inspired: header bar with mono labels, then a 2-column
 * checklist grid with custom neobrutalism checkboxes. Ends with a highlighted
 * note callout in coral.
 */
export function ClientDeliverables() {
  return (
    <Section id="deliverables" className="py-16 sm:py-24">
      <div className="mb-8 sm:mb-12">
        <SectionHeader
          eyebrow="DELIVERABLES"
          number="S/05"
          title={
            <>
              WHAT YOU <br className="hidden sm:block" />
              ACTUALLY <span className="text-[var(--cobalt)]">GET.</span>
            </>
          }
          description="Daftar deliverable inti yang diserahkan saat proyek selesai. Cakupan final mengikuti ruang lingkup yang disepakati."
        />
      </div>

      {/* Spec sheet container */}
      <div className="bg-[var(--surface)] nb-border-2 nb-shadow-lg overflow-hidden">
        {/* Document header row */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-ink px-4 py-3 text-cream sm:px-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--yellow)]">
              DOC
            </span>
            <span className="font-mono-label text-[10px] text-cream/40">/</span>
            <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-cream">
              DELIVERABLES
            </span>
            <span className="font-mono-label text-[10px] text-cream/40">/</span>
            <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-cream">
              v1.0
            </span>
          </div>
          <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-cream/70">
            {String(clientDeliverables.length).padStart(2, "0")} ITEMS
          </span>
        </div>

        {/* Checklist grid: 1 col mobile, 2 cols desktop. 2px ink dividers via gap-0.5 + bg-ink. */}
        <ul
          className="grid grid-cols-1 gap-0.5 bg-ink md:grid-cols-2"
          aria-label="Daftar deliverables"
        >
          {clientDeliverables.map((item, i) => (
            <li
              key={item}
              className="flex items-start gap-3 bg-[var(--surface)] p-4 sm:p-5"
            >
              <CheckSquare />
              <div className="flex flex-col gap-0.5">
                <span
                  className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold leading-snug text-ink sm:text-base">
                  {item}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Note callout — coral background, thick border, small shadow */}
      <aside
        className="mt-8 flex items-start gap-4 bg-[var(--coral)] nb-border-2 nb-shadow-sm p-5 sm:p-6"
        aria-label="Catatan deliverables"
      >
        <DecorativeShape
          kind="triangle"
          color="var(--ink)"
          rotate={-8}
          className="hidden h-10 w-10 shrink-0 sm:block"
        />
        <div className="flex flex-col gap-1">
          <p className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-ink/70">
            NOTE
          </p>
          <p className="text-sm leading-relaxed text-ink sm:text-base">
            {deliverablesNote}
          </p>
        </div>
      </aside>
    </Section>
  );
}

/** Custom neobrutalism checkbox: teal square with 2px ink border + bold check mark. */
function CheckSquare() {
  return (
    <span
      className="grid h-7 w-7 shrink-0 place-items-center bg-[var(--teal)] nb-border-2"
      aria-hidden
    >
      <Check className="h-4 w-4 text-ink" strokeWidth={3.5} />
    </span>
  );
}

export default ClientDeliverables;
