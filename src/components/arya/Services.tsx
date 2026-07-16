import { services, type Service } from "@/config/site";
import { Section, SectionHeader, DecorativeShape, MonoTag } from "./primitives";
import { cn, accentBg, accentShadow } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { AppWindow, RefreshCw, Bot, Sparkles, Link2 } from "lucide-react";

const iconMap: Record<Service["icon"], LucideIcon> = {
  window: AppWindow,
  refresh: RefreshCw,
  bot: Bot,
  spark: Sparkles,
  link: Link2,
};

export function Services() {
  return (
    <Section id="services" className="py-16 sm:py-24">
      <div className="mb-10 flex flex-col gap-4 sm:mb-14">
        <SectionHeader
          eyebrow="NOT JUST A WEBSITE"
          number="S/01"
          title={
            <>
              APA YANG BISA <br className="hidden sm:block" />
              SAYA <span className="text-[var(--cobalt)]">BANTU?</span>
            </>
          }
          description="Lima area utama. Setiap area dikerjakan sesuai kebutuhan proyek—bukan template yang dipaksakan."
        />
      </div>

      {/* Varied layout: alternating full-width rows for visual distinction */}
      <div className="flex flex-col gap-6">
        {services.map((service, i) => (
          <ServiceBlock key={service.index} service={service} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}

function ServiceBlock({ service, flip }: { service: Service; flip: boolean }) {
  const Icon = iconMap[service.icon];
  return (
    <article
      className={cn(
        "relative grid grid-cols-1 gap-0 bg-[var(--surface)] nb-border-4 nb-shadow-lg md:grid-cols-[auto_1fr]",
        flip && "md:[&>div:first-child]:order-2"
      )}
    >
      {/* Icon panel */}
      <div
        className={cn(
          "flex items-center justify-center p-6 sm:p-8",
          accentBg[service.accent],
          flip ? "md:border-l-[3px]" : "md:border-r-[3px]",
          "border-ink"
        )}
        style={{ borderRight: flip ? "none" : "3px solid var(--ink)", borderLeft: flip ? "3px solid var(--ink)" : "none" }}
      >
        <div className="flex flex-col items-center gap-3">
          <span
            className={cn(
              "grid h-16 w-16 place-items-center bg-cream nb-border-2 nb-shadow-sm transition-transform duration-200 hover:rotate-6 sm:h-20 sm:w-20",
              accentShadow[service.accent]
            )}
          >
            <Icon className="h-8 w-8 text-ink sm:h-10 sm:w-10" aria-hidden />
          </span>
          <span className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink">
            {service.index}
          </span>
        </div>
      </div>

      {/* Content panel */}
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
            {service.title}
          </h3>
          <DecorativeShape
            kind="plus"
            color="var(--ink)"
            rotate={45}
            className="h-6 w-6 opacity-40"
          />
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-ink/80">
          {service.description}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {service.examples.map((ex) => (
            <MonoTag key={ex} color="cream">
              {ex}
            </MonoTag>
          ))}
        </div>
      </div>
    </article>
  );
}
