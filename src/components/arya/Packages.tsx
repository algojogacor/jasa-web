"use client";

import { useState } from "react";
import { packages, packageFeatures, type Package, type PackageFeature } from "@/config/site";
import { Section, SectionHeader, NeobrutalButton, MonoTag, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";
import { Check, ArrowUpRight, LayoutGrid, Table } from "lucide-react";

const accentMap: Record<Package["accent"], { bg: string; bar: string; check: string }> = {
  teal: { bg: "bg-[var(--surface)]", bar: "bg-[var(--teal)]", check: "text-[var(--teal)]" },
  yellow: { bg: "bg-[var(--surface)]", bar: "bg-[var(--yellow)]", check: "text-ink" },
  coral: { bg: "bg-ink text-cream", bar: "bg-[var(--coral)]", check: "text-[var(--coral)]" },
};

const pkgKeyMap: Record<string, "starter" | "build" | "custom"> = {
  starter: "starter",
  build: "build",
  custom: "custom",
};

/**
 * Packages — transparent package guide (NOT exact pricing).
 * Toggle between card view and side-by-side comparison table.
 */
export function Packages() {
  const [view, setView] = useState<"cards" | "compare">("cards");

  return (
    <Section id="packages" className="py-16 sm:py-24">
      <div className="mb-8 sm:mb-12">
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

      {/* View toggle */}
      <div className="mb-8 flex items-center gap-2">
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
          View:
        </span>
        <button
          type="button"
          onClick={() => setView("cards")}
          aria-pressed={view === "cards"}
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-2 font-mono-label text-xs font-bold uppercase tracking-wider nb-border-2 transition-all",
            view === "cards"
              ? "bg-ink text-cream nb-shadow-sm"
              : "bg-cream text-ink hover:bg-[var(--yellow)]"
          )}
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden />
          Cards
        </button>
        <button
          type="button"
          onClick={() => setView("compare")}
          aria-pressed={view === "compare"}
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-2 font-mono-label text-xs font-bold uppercase tracking-wider nb-border-2 transition-all",
            view === "compare"
              ? "bg-ink text-cream nb-shadow-sm"
              : "bg-cream text-ink hover:bg-[var(--yellow)]"
          )}
        >
          <Table className="h-3.5 w-3.5" aria-hidden />
          Compare
        </button>
      </div>

      {view === "cards" ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.key} pkg={pkg} />
          ))}
        </div>
      ) : (
        <CompareTable />
      )}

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

function CompareTable() {
  return (
    <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden">
      {/* Header row */}
      <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] border-b-[3px] border-ink" style={{ borderBottom: "3px solid var(--ink)" }}>
        <div className="p-3 bg-ink text-cream sm:p-4">
          <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
            Fitur
          </p>
        </div>
        {packages.map((pkg, i) => (
          <div
            key={pkg.key}
            className={cn(
              "p-3 sm:p-4",
              pkg.accent === "teal" && "bg-[var(--teal)]",
              pkg.accent === "yellow" && "bg-[var(--yellow)]",
              pkg.accent === "coral" && "bg-[var(--coral)]"
            )}
            style={{ borderLeft: "3px solid var(--ink)" }}
          >
            <p className="font-display text-xs font-black uppercase tracking-tight text-ink sm:text-sm">
              {pkg.name}
            </p>
            <p className="mt-0.5 hidden font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/60 sm:block">
              {pkg.label}
            </p>
          </div>
        ))}
      </div>

      {/* Feature rows */}
      <ul>
        {packageFeatures.map((row, i) => (
          <li
            key={row.feature}
            className={cn(
              "grid grid-cols-[1.5fr_repeat(3,1fr)] border-b-2 border-ink/15",
              i % 2 === 1 && "bg-cream/40"
            )}
            style={{ borderBottom: i === packageFeatures.length - 1 ? "none" : "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
          >
            <div className="flex items-center gap-2 p-3 sm:p-4">
              <span className="font-mono-label text-[10px] font-bold tabular-nums text-ink/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xs font-semibold text-ink sm:text-sm">{row.feature}</span>
            </div>
            {(["starter", "build", "custom"] as const).map((pkgKey) => {
              const value = row[pkgKeyMap[pkgKey]];
              return (
                <div
                  key={pkgKey}
                  className="grid place-items-center p-2 sm:p-3"
                  style={{ borderLeft: "3px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
                  role="cell"
                  aria-label={`${pkgKey}: ${value === true ? "included" : value === "partial" ? "partial" : "not included"}`}
                >
                  <FeatureCell value={value} />
                </div>
              );
            })}
          </li>
        ))}
      </ul>

      {/* Note row */}
      <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] border-t-[3px] border-ink" style={{ borderTop: "3px solid var(--ink)" }}>
        <div className="p-3 bg-ink text-cream sm:p-4">
          <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
            Note
          </p>
        </div>
        {packages.map((pkg) => (
          <div
            key={pkg.key}
            className="p-3 sm:p-4"
            style={{ borderLeft: "3px solid var(--ink)" }}
          >
            <p className="font-mono-label text-[10px] leading-relaxed text-ink/70">{pkg.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureCell({ value }: { value: PackageFeature["starter"] }) {
  if (value === true) {
    return (
      <span className="grid h-6 w-6 place-items-center bg-[var(--teal)] nb-border-2" title="Termasuk">
        <Check className="h-3.5 w-3.5 text-ink" strokeWidth={3.5} aria-hidden />
        <span className="sr-only">Termasuk</span>
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="grid h-6 w-6 place-items-center bg-[var(--yellow)] nb-border-2" title="Sebagian">
        <span className="font-display text-sm font-black text-ink">◐</span>
        <span className="sr-only">Sebagian</span>
      </span>
    );
  }
  return (
    <span className="grid h-6 w-6 place-items-center bg-cream nb-border-2" title="Tidak termasuk">
      <span className="font-display text-sm font-black text-ink/30">—</span>
      <span className="sr-only">Tidak termasuk</span>
    </span>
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
