import { existingReview } from "@/config/site";
import {
  Section,
  SectionHeader,
  NeobrutalButton,
  MonoTag,
  DecorativeShape,
} from "./primitives";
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
          {/* Left: illustration */}
          <div className="order-2 md:order-1">
            <OldCodeIllustration className="mx-auto w-full max-w-sm" />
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

/**
 * OldCodeIllustration — original neobrutalism SVG: a browser window showing
 * messy legacy code, with a warning triangle overlapping the top-right corner
 * and a circular refresh arrow at the bottom-right. Purely decorative.
 */
function OldCodeIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      className={className}
      aria-hidden
      role="presentation"
    >
      {/* Stacked back code block (depth) */}
      <rect
        x="36"
        y="50"
        width="170"
        height="116"
        rx="8"
        fill="var(--cream)"
        stroke="var(--ink)"
        strokeWidth="3"
      />

      {/* Browser window */}
      <rect
        x="18"
        y="30"
        width="184"
        height="124"
        rx="8"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      {/* Top bar */}
      <path
        d="M18 38 a8 8 0 0 1 8 -8 h168 a8 8 0 0 1 8 8 v14 h-184 z"
        fill="var(--cobalt)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      {/* Traffic-light dots */}
      <circle cx="32" cy="41" r="3.6" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="46" cy="41" r="3.6" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="60" cy="41" r="3.6" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2" />
      {/* URL bar */}
      <rect
        x="78"
        y="36"
        width="112"
        height="10"
        rx="2"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="2"
      />

      {/* Messy legacy code lines */}
      <rect x="32" y="66" width="124" height="6" rx="1" fill="var(--ink)" opacity="0.85" />
      <rect x="42" y="80" width="104" height="6" rx="1" fill="var(--cobalt)" />
      <rect x="42" y="94" width="82" height="6" rx="1" fill="var(--ink)" opacity="0.55" />
      <rect x="32" y="108" width="116" height="6" rx="1" fill="var(--teal)" />
      <rect x="42" y="122" width="64" height="6" rx="1" fill="var(--ink)" opacity="0.7" />
      <rect x="32" y="138" width="96" height="6" rx="1" fill="var(--coral)" />

      {/* Warning triangle (top-right overlap) */}
      <g transform="translate(166 -8)">
        <path
          d="M30 6 L54 48 L6 48 Z"
          fill="var(--yellow)"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="27" y="20" width="6" height="16" rx="1" fill="var(--ink)" />
        <circle cx="30" cy="42" r="2.6" fill="var(--ink)" />
      </g>

      {/* Refresh arrow (bottom-right overlap) */}
      <g transform="translate(178 120)">
        <path
          d="M26 6 A20 20 0 1 1 6 26"
          fill="none"
          stroke="var(--coral)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M26 6 L33 6 L33 13"
          fill="none"
          stroke="var(--coral)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export default ExistingProjectReview;
