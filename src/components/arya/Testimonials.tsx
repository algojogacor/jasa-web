import { testimonials, siteConfig } from "@/config/site";
import { Section, SectionHeader, MonoTag, NeobrutalButton, DecorativeShape } from "./primitives";
import { ArrowUpRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

/**
 * Testimonials — only renders when siteConfig.showTestimonials === true.
 * When disabled, returns null. NEVER publishes placeholder testimonials as real.
 *
 * Layout: one large featured quote + two smaller offset quotes with
 * slight rotations and varied background colors. NOT three identical cards.
 */
export function Testimonials() {
  // CRITICAL: hide the entire section unless explicitly enabled.
  // Truthiness check compiles whether the flag is the literal `false`
  // (default config) or flipped to `true` after real testimonials are added.
  if (!siteConfig.showTestimonials) {
    return null;
  }

  // Defensive: never render an empty list as if it were real testimonials.
  if (testimonials.length === 0) {
    return null;
  }

  const [featured, ...rest] = testimonials;
  const smalls = rest.slice(0, 2);

  return (
    <Section id="testimonials" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-14">
        <SectionHeader
          eyebrow="TESTIMONIALS"
          number="S/08"
          title={
            <>
              WHAT THEY SAID <br className="hidden sm:block" />
              AFTER WE <span className="text-[var(--coral)]">BUILT IT.</span>
            </>
          }
          description="Bukan hanya soal tampilannya. Website dan sistem yang dibuat harus benar-benar dapat digunakan sesuai kebutuhan."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
        {/* Featured large quote */}
        <FeaturedTestimonial testimonial={featured} className="lg:col-span-3" />

        {/* Smaller offset quotes */}
        {smalls.length > 0 && (
          <div className="flex flex-col gap-6 lg:col-span-2">
            {smalls.map((t, i) => (
              <SmallTestimonial key={t.id} testimonial={t} rotate={i % 2 === 0 ? -1 : 1} />
            ))}
          </div>
        )}
      </div>

      {/* CTA to related project / portfolio */}
      <div className="mt-10 sm:mt-12 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono-label text-xs text-ink/60 max-w-md">
          → Lihat project terkait di portfolio lengkap.
        </p>
        <NeobrutalButton
          href={siteConfig.portfolioUrl}
          external
          color="ink"
          size="md"
          ariaLabel="Lihat project terkait di portfolio eksternal"
        >
          LIHAT PROJECT TERKAIT <ArrowUpRight className="h-4 w-4" aria-hidden />
        </NeobrutalButton>
      </div>
    </Section>
  );
}

type Testimonial = (typeof testimonials)[number];

function FeaturedTestimonial({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "relative flex flex-col gap-6 overflow-hidden bg-[var(--surface)] nb-border-4 nb-shadow-lg p-6 sm:p-10",
        className
      )}
    >
      {/* Decorative quote mark in corner */}
      <Quote
        className="absolute -right-2 -top-2 h-24 w-24 text-ink/[0.07] sm:right-4 sm:top-4 sm:h-32 sm:w-32"
        aria-hidden
        strokeWidth={2}
      />
      <DecorativeShape
        kind="star"
        color="var(--yellow)"
        rotate={-12}
        className="absolute bottom-4 right-6 h-10 w-10 opacity-90"
      />

      <div className="flex flex-wrap items-center gap-2">
        <MonoTag color="ink">{testimonial.label}</MonoTag>
        <MonoTag color="cobalt">{testimonial.projectType}</MonoTag>
        {testimonial.isPlaceholder && (
          <MonoTag color="coral">● PLACEHOLDER</MonoTag>
        )}
      </div>

      <blockquote className="relative">
        <p className="font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl md:text-4xl">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      <figcaption className="mt-auto flex flex-col gap-1 border-t-2 border-ink pt-4">
        <span className="font-display text-lg font-bold uppercase tracking-tight text-ink sm:text-xl">
          {testimonial.name}
        </span>
        <span className="font-mono-label text-xs text-ink/70 uppercase tracking-wider">
          {testimonial.role}
        </span>
      </figcaption>
    </article>
  );
}

function SmallTestimonial({
  testimonial,
  rotate,
}: {
  testimonial: Testimonial;
  rotate: number;
}) {
  const style: CSSProperties = { transform: `rotate(${rotate}deg)` };
  // Alternate surface / yellow-tinted backgrounds
  const bg =
    rotate < 0
      ? "var(--surface)"
      : "color-mix(in srgb, var(--yellow) 22%, var(--surface))";

  return (
    <article
      style={{ ...style, backgroundColor: bg }}
      className="flex flex-1 flex-col gap-4 nb-border-2 nb-shadow p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <MonoTag color={rotate < 0 ? "teal" : "ink"}>{testimonial.label}</MonoTag>
        <MonoTag color="cream">{testimonial.projectType}</MonoTag>
        {testimonial.isPlaceholder && (
          <MonoTag color="coral">● PH</MonoTag>
        )}
      </div>
      <blockquote>
        <p className="text-base font-medium leading-relaxed text-ink sm:text-lg">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>
      <figcaption className="mt-auto border-t-2 border-ink pt-3">
        <span className="font-display text-sm font-bold uppercase tracking-tight text-ink">
          {testimonial.name}
        </span>
        <span className="ml-2 font-mono-label text-[10px] uppercase tracking-wider text-ink/60">
          / {testimonial.role}
        </span>
      </figcaption>
    </article>
  );
}

export default Testimonials;
