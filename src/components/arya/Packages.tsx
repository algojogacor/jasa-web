import { packages, type Package } from "@/config/site";
import { Section, SectionHeader, NeobrutalButton, MonoTag, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";
import { Check, ArrowUpRight } from "lucide-react";

const accentMap: Record<Package["accent"], { bg: string; bar: string; check: string }> = {
  teal: { bg: "bg-[var(--surface)]", bar: "bg-[var(--teal)]", check: "text-[var(--teal)]" },
  yellow: { bg: "bg-[var(--surface)]", bar: "bg-[var(--yellow)]", check: "text-ink" },
  coral: { bg: "bg-ink text-cream", bar: "bg-[var(--coral)]", check: "text-[var(--coral)]" },
};

/**
 * Packages — transparent package guide (NOT exact pricing).
 * Honest: estimates come after a brief. Three tiers with different visual treatments.
 */
export function Packages() {
  return (
    <Section id="packages" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-14">
        <SectionHeader
          eyebrow="PACKAGE GUIDE"
          number="S/16"
          sectionId="packages"
          title={
            <>
              BUKAN HARGA <br className="hidden sm:block" />
              <span className="text-[var(--coral)]">PASTI.</span>
            </>
          }
          description="Panduan paket supaya ada gambaran. Estimasi biaya & waktu tetap diberikan setelah brief—tidak ada angka yang dipaksakan."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {packages.map((pkg) => (
          <PackageCard key={pkg.key} pkg={pkg} />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <p className="font-mono-label text-xs text-ink/60 sm:text-sm">
          ↳ Setiap paket dapat disesuaikan. Ceritakan kebutuhanmu untuk estimasi yang akurat.
        </p>
        <NeobrutalButton href="#start-project" color="ink" size="md">
          MINTA ESTIMASI <ArrowUpRight className="h-4 w-4" aria-hidden />
        </NeobrutalButton>
      </div>
    </Section>
  );
}

function PackageCard({ pkg }: { pkg: Package }) {
  const a = accentMap[pkg.accent];
  const isInverted = pkg.accent === "coral";
  return (
    <article
      className={cn(
        "relative flex flex-col nb-border-4 nb-shadow-lg",
        pkg.highlighted ? "md:-translate-y-3 nb-shadow-cobalt" : "",
        a.bg
      )}
    >
      {/* Top accent bar */}
      <div aria-hidden className={cn("h-3 w-full", a.bar)} style={{ borderBottom: "3px solid var(--ink)" }} />

      {pkg.highlighted && (
        <div className="absolute -right-2 -top-3 rotate-6">
          <MonoTag color="coral" className="nb-shadow-sm">
            ★ POPULAR
          </MonoTag>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
            {pkg.name}
          </h3>
          <DecorativeShape
            kind={pkg.accent === "teal" ? "ring" : pkg.accent === "yellow" ? "star" : "blob"}
            color={pkg.accent === "teal" ? "var(--teal)" : pkg.accent === "yellow" ? "var(--yellow)" : "var(--coral)"}
            rotate={12}
            className="h-7 w-7"
          />
        </div>
        <MonoTag color={isInverted ? "yellow" : "ink"}>{pkg.label}</MonoTag>
        <p className={cn("text-sm leading-relaxed", isInverted ? "text-cream/80" : "text-ink/75")}>
          {pkg.tagline}
        </p>

        <ul className="flex flex-1 flex-col gap-2.5 pt-1">
          {pkg.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className={cn(
                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center bg-cream nb-border-2",
                  isInverted && "bg-cream"
                )}
              >
                <Check className={cn("h-3.5 w-3.5", a.check)} strokeWidth={3.5} aria-hidden />
              </span>
              <span className={cn("text-sm leading-snug", isInverted ? "text-cream/90" : "text-ink/85")}>
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "mt-2 p-3 nb-border-2 text-xs leading-relaxed",
            isInverted ? "bg-cream/10 text-cream/70" : "bg-cream text-ink/70"
          )}
        >
          <span className="font-mono-label font-bold uppercase">Note: </span>
          {pkg.note}
        </div>
      </div>
    </article>
  );
}
