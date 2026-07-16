import { about, siteConfig } from "@/config/site";
import { Section, SectionHeader, NeobrutalButton, DecorativeShape } from "./primitives";
import { ShareToSocial } from "./ShareToSocial";
import { SkillsMatrix } from "./SkillsMatrix";
import { ArrowUpRight } from "lucide-react";

/**
 * About — two-column layout.
 *
 * Left  — heading "I BUILD THINGS FOR THE WEB.", copy paragraph, CTA button
 *          to the external portfolio, and an original geometric "A" monogram
 *          SVG anchored in the top-right corner of the column.
 *
 * Right — a "spec sheet" index card: ink header bar with mono labels
 *          (TECHNICAL PROFILE / 08 ITEMS / v1.0) and 8 profile rows. Each
 *          row has a mono index number (01–08), the profile label, and a
 *          small geometric DecorativeShape cycling through shapes/colors.
 *          NO skill bars, percentages, years, or certs.
 */
export function About() {
  return (
    <Section id="about" className="py-16 sm:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Left column */}
        <div className="relative flex flex-col gap-6">
          {/* A monogram — original geometric SVG, top-right of the column */}
          <AMonogram
            className="pointer-events-none absolute right-0 top-0 hidden h-28 w-28 sm:block lg:h-36 lg:w-36"
          />

          <div className="sm:pr-32 lg:pr-40">
            <SectionHeader
              eyebrow="ABOUT"
              number="S/13"
              sectionId="about"
              title={
                <>
                  I BUILD THINGS <br className="hidden sm:block" />
                  FOR THE <span className="text-[var(--cobalt)]">WEB.</span>
                </>
              }
            />
          </div>

          <p className="max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg">
            {about.copy}
          </p>

          <div>
            <NeobrutalButton
              href={siteConfig.portfolioUrl}
              external
              color="ink"
              size="lg"
              ariaLabel={`${about.cta} — external portfolio`}
            >
              {about.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </NeobrutalButton>
          </div>

          <ShareToSocial className="mt-2" />
        </div>

        {/* Right column — spec sheet */}
        <article className="overflow-hidden bg-[var(--surface)] nb-border-2 nb-shadow-lg">
          {/* Header bar */}
          <header className="flex items-center justify-between gap-3 bg-ink px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <span
                className="grid h-5 w-5 shrink-0 place-items-center"
                style={{ backgroundColor: "var(--yellow)" }}
                aria-hidden
              >
                <span className="h-1.5 w-1.5 bg-ink" />
              </span>
              <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-cream sm:text-xs">
                TECHNICAL PROFILE
              </span>
            </div>
            <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-cream/70 sm:text-xs">
              08 ITEMS / v1.0
            </span>
          </header>

          {/* Profile rows */}
          <ul className="flex flex-col">
            {about.profile.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-4 border-b-2 border-ink/15 px-4 py-3 last:border-b-0 sm:px-5 sm:py-4"
              >
                <span className="font-mono-label text-xs font-bold text-ink/45 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-sm font-bold uppercase tracking-tight text-ink sm:text-base">
                  {item}
                </span>
                <ProfileShape index={i} />
              </li>
            ))}
          </ul>
        </article>

        {/* Skills matrix radar — honest levels, not fake percentages */}
        <SkillsMatrix className="lg:col-span-2" />
      </div>
    </Section>
  );
}

/**
 * ProfileShape — small geometric marker that cycles through shape kinds and
 * accent colors per row. Purely decorative.
 */
function ProfileShape({ index }: { index: number }) {
  const shapes = [
    { kind: "square", color: "var(--cobalt)" },
    { kind: "circle", color: "var(--yellow)" },
    { kind: "triangle", color: "var(--teal)" },
    { kind: "ring", color: "var(--coral)" },
    { kind: "star", color: "var(--cobalt)" },
    { kind: "plus", color: "var(--ink)" },
    { kind: "blob", color: "var(--teal)" },
    { kind: "dot-grid", color: "var(--ink)" },
  ] as const;
  const s = shapes[index % shapes.length];
  return (
    <DecorativeShape
      kind={s.kind}
      color={s.color}
      className="h-5 w-5 shrink-0"
      ariaHidden
    />
  );
}

/**
 * AMonogram — original geometric "A" built from a cobalt triangle silhouette,
 * a yellow crossbar, a cream negative-space cutout (the inner triangle), and
 * a coral accent dot. NOT a personal portrait. Purely decorative.
 */
function AMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden
      role="presentation"
    >
      {/* Outer A triangle */}
      <path
        d="M60 8 L110 110 L10 110 Z"
        fill="var(--cobalt)"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Inner negative-space triangle (cream cutout) */}
      <path
        d="M60 40 L88 100 L32 100 Z"
        fill="var(--cream)"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Crossbar */}
      <rect
        x="26"
        y="76"
        width="68"
        height="10"
        fill="var(--yellow)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      {/* Coral accent dot in the upper counter */}
      <circle cx="60" cy="60" r="4.5" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}

export default About;
