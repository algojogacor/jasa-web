import { services, type Service } from "@/config/site";
import { Section, SectionHeader, DecorativeShape, MonoTag } from "./primitives";
import { cn, accentBg, accentShadow } from "@/lib/utils";

export function Services() {
  return (
    <Section id="services" className="py-16 sm:py-24">
      <div className="mb-10 flex flex-col gap-4 sm:mb-14">
        <SectionHeader
          eyebrow="NOT JUST A WEBSITE"
          number="S/01"
          sectionId="services"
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

/* Custom hand-drawn neobrutalism service icons (original SVGs, not generic lucide) */
function ServiceIcon({ kind, className }: { kind: Service["icon"]; className?: string }) {
  const stroke = "var(--ink)";
  if (kind === "window") {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
        <rect x="5" y="8" width="38" height="32" rx="3" fill="var(--cream)" stroke={stroke} strokeWidth="3" />
        <path d="M5 16 H43" stroke={stroke} strokeWidth="3" />
        <circle cx="10" cy="12" r="1.6" fill="var(--coral)" stroke={stroke} strokeWidth="1.5" />
        <circle cx="15" cy="12" r="1.6" fill="var(--yellow)" stroke={stroke} strokeWidth="1.5" />
        <circle cx="20" cy="12" r="1.6" fill="var(--teal)" stroke={stroke} strokeWidth="1.5" />
        <rect x="10" y="22" width="14" height="3" fill={stroke} />
        <rect x="10" y="28" width="22" height="2" fill={stroke} opacity="0.4" />
        <rect x="10" y="33" width="18" height="2" fill={stroke} opacity="0.4" />
        <rect x="30" y="22" width="9" height="13" fill="var(--cobalt)" stroke={stroke} strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "refresh") {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
        <path d="M10 24 a14 14 0 0 1 24 -10" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M34 8 L34 14 L28 14" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M38 24 a14 14 0 0 1 -24 10" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M14 40 L14 34 L20 34" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="24" cy="24" r="3.5" fill="var(--coral)" stroke={stroke} strokeWidth="2.5" />
      </svg>
    );
  }
  if (kind === "bot") {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
        <rect x="9" y="14" width="30" height="24" rx="4" fill="var(--cream)" stroke={stroke} strokeWidth="3" />
        <circle cx="18" cy="24" r="2.6" fill={stroke} />
        <circle cx="30" cy="24" r="2.6" fill={stroke} />
        <path d="M18 31 Q24 35 30 31" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <rect x="19" y="5" width="10" height="6" rx="1.5" fill="var(--cream)" stroke={stroke} strokeWidth="2.5" />
        <path d="M24 5 V2" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="2" r="2" fill="var(--coral)" stroke={stroke} strokeWidth="1.5" />
        <path d="M9 22 H4 M39 22 H44" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="3" cy="22" r="1.5" fill="var(--yellow)" stroke={stroke} strokeWidth="1.2" />
        <circle cx="45" cy="22" r="1.5" fill="var(--teal)" stroke={stroke} strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === "spark") {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
        <path
          d="M24 4 L29 18 L44 19 L32 28 L36 43 L24 34 L12 43 L16 28 L4 19 L19 18 Z"
          fill="var(--yellow)"
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="3" fill={stroke} />
        <path d="M24 13 V9 M24 39 V35 M13 24 H9 M39 24 H35" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  // link
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
      <rect x="6" y="14" width="14" height="14" rx="2" fill="var(--coral)" stroke={stroke} strokeWidth="3" />
      <rect x="28" y="20" width="14" height="14" rx="2" fill="var(--teal)" stroke={stroke} strokeWidth="3" />
      <path d="M20 21 H28" stroke={stroke} strokeWidth="3" strokeDasharray="3 2.5" />
      <circle cx="13" cy="21" r="2" fill={stroke} />
      <circle cx="35" cy="27" r="2" fill={stroke} />
    </svg>
  );
}

const tagColorMap: Record<Service["accent"], "cream" | "yellow" | "teal" | "cobalt" | "coral"> = {
  cobalt: "cobalt",
  yellow: "yellow",
  teal: "teal",
  coral: "coral",
};

function ServiceBlock({ service, flip }: { service: Service; flip: boolean }) {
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
          "relative flex flex-col items-center justify-center gap-4 p-6 sm:p-8",
          accentBg[service.accent]
        )}
        style={{ borderRight: flip ? "none" : "3px solid var(--ink)", borderLeft: flip ? "3px solid var(--ink)" : "none" }}
      >
        {/* Big ghost index behind icon */}
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center font-display text-[8rem] font-black leading-none text-ink/10 sm:text-[10rem]"
        >
          {service.index}
        </span>
        <span
          className={cn(
            "relative grid h-20 w-20 place-items-center bg-cream nb-border-2 nb-shadow-sm transition-transform duration-200 hover:rotate-6 sm:h-24 sm:w-24",
            accentShadow[service.accent]
          )}
        >
          <ServiceIcon kind={service.icon} className="h-12 w-12 sm:h-14 sm:w-14" />
        </span>
        <span className="relative font-mono-label text-sm font-bold uppercase tracking-wider text-ink">
          / {service.index}
        </span>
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
          {service.examples.map((ex, i) => (
            <MonoTag key={ex} color={i % 4 === 3 ? tagColorMap[service.accent] : "cream"}>
              {ex}
            </MonoTag>
          ))}
        </div>
      </div>
    </article>
  );
}
