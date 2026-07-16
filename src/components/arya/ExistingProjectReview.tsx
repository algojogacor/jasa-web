import { existingReview } from "@/config/site";
import {
  Section,
  SectionHeader,
  NeobrutalButton,
  MonoTag,
  DecorativeShape,
} from "./primitives";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

/**
 * ExistingProjectReview — highlighted section for clients who already have a
 * website or source code from another developer. Stands out from neighbors
 * via a coral full-bleed panel rotated -1deg with a thick border + large
 * offset shadow. Asymmetric two-column layout: illustration on the left,
 * heading + CTA + disclaimer on the right.
 *
 * The disclaimer lives in its own mono-typed box so it reads as a technical
 * footnote, not marketing copy. The CTA scrolls to the project form.
 */
export function ExistingProjectReview() {
  const panelStyle: CSSProperties = {
    backgroundColor: "var(--coral)",
    transform: "rotate(-1deg)",
  };

  return (
    <Section id="existing-review" className="py-16 sm:py-24">
      <article
        style={panelStyle}
        className="relative overflow-hidden nb-border-4 nb-shadow-lg p-6 sm:p-10 md:p-12"
      >
        {/* Decorative cross in the top-right corner */}
        <DecorativeShape
          kind="cross"
          color="var(--ink)"
          rotate={12}
          className="absolute right-3 top-3 hidden h-12 w-12 opacity-80 sm:block sm:right-6 sm:top-6 sm:h-16 sm:w-16"
        />
        {/* Small accent dot-grid in the bottom-left */}
        <DecorativeShape
          kind="dot-grid"
          color="var(--ink)"
          rotate={0}
          className="absolute bottom-3 left-3 hidden h-10 w-10 opacity-50 sm:block sm:bottom-6 sm:left-6"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-12">
          {/* Left: interactive before/after slider */}
          <div className="order-2 md:order-1">
            <BeforeAfterSlider />
            <p className="mt-3 text-center font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
              Contoh interaktif · Geser atau gunakan tombol panah
            </p>
          </div>

          {/* Right: heading + description + CTA + disclaimer */}
          <div className="order-1 flex flex-col gap-5 md:order-2">
            <SectionHeader
              eyebrow="TECHNICAL REVIEW"
              number="S/09"
              title={existingReview.heading}
              description={existingReview.description}
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <NeobrutalButton
                href="#start-project"
                color="ink"
                size="lg"
                ariaLabel={existingReview.cta}
              >
                {existingReview.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </NeobrutalButton>
              <MonoTag color="cream">REVIEW DULU · BARU NGEPRISE</MonoTag>
            </div>

            {/* Disclaimer box — mono-typed footnote */}
            <div className="nb-border-2 bg-cream p-3 sm:p-4">
              <p className="font-mono-label text-[10px] sm:text-xs leading-relaxed uppercase tracking-wider text-ink/70 break-words">
                <span aria-hidden>⚠ </span>
                {existingReview.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </article>
    </Section>
  );
}

export default ExistingProjectReview;
