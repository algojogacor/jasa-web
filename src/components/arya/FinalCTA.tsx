import { ArrowUpRight } from "lucide-react";
import { finalCta, siteConfig } from "@/config/site";
import { DecorativeShape } from "./primitives";

export function FinalCTA() {
  return (
    <section
      className="relative overflow-hidden bg-[var(--coral)] py-16 sm:py-24"
      style={{ borderTop: "4px solid var(--ink)", borderBottom: "4px solid var(--ink)" }}
    >
      {/* Decorative shapes */}
      <DecorativeShape
        kind="star"
        color="var(--yellow)"
        rotate={15}
        className="absolute left-[5%] top-[12%] h-14 w-14 opacity-90 animate-float hidden md:block"
      />
      <DecorativeShape
        kind="ring"
        color="var(--ink)"
        rotate={-12}
        className="absolute right-[6%] bottom-[14%] h-20 w-20 opacity-80 hidden md:block"
      />
      <DecorativeShape
        kind="plus"
        color="var(--teal)"
        rotate={25}
        className="absolute right-[40%] top-[8%] h-10 w-10 opacity-90 hidden lg:block"
      />
      <DecorativeShape
        kind="square"
        color="var(--cobalt)"
        rotate={8}
        className="absolute left-[12%] bottom-[10%] h-12 w-12 opacity-90 hidden md:block"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:px-8">
        <span className="font-mono-label text-xs font-bold uppercase tracking-[0.25em] text-ink/70">
          ◆ LET&apos;S BUILD
        </span>

        <h2 className="font-display text-[clamp(1.9rem,6vw,4rem)] font-black uppercase leading-[0.95] tracking-tight">
          {finalCta.headlineLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h2>

        <p className="max-w-2xl text-base leading-relaxed text-ink/85 sm:text-lg">
          {finalCta.supporting}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={finalCta.primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm sm:text-lg"
          >
            {finalCta.primary.label} <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={finalCta.secondary.href}
            className="inline-flex items-center gap-2 bg-cream px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow nb-pressable-sm sm:text-lg"
          >
            {finalCta.secondary.label} <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={finalCta.additional.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--yellow)] px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow nb-pressable-sm sm:text-lg"
          >
            {finalCta.additional.label} <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
        </div>

        <p className="font-mono-label text-xs text-ink/60">
          ↳ {siteConfig.portfolioUrl.replace("https://", "")}
        </p>
      </div>
    </section>
  );
}
