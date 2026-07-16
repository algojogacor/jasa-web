import { comparisonColumns, comparisonRows, type ComparisonCell } from "@/config/site";
import { Section, SectionHeader, MonoTag, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";

const cellMeta: Record<ComparisonCell, { symbol: string; cellClass: string; label: string }> = {
  full: { symbol: "●", cellClass: "bg-[var(--teal)] text-ink", label: "Full support" },
  partial: { symbol: "◐", cellClass: "bg-[var(--yellow)] text-ink", label: "Partial" },
  none: { symbol: "○", cellClass: "bg-cream text-ink/40", label: "Not applicable" },
  "n/a": { symbol: "—", cellClass: "bg-cream text-ink/30", label: "N/A" },
};

const accentBg: Record<string, string> = {
  cobalt: "bg-[var(--cobalt)]",
  yellow: "bg-[var(--yellow)]",
  teal: "bg-[var(--teal)]",
  coral: "bg-[var(--coral)]",
};

/**
 * ProjectTypeComparison — Website vs Web App vs Bot vs AI matrix.
 * Helps non-technical clients understand which project type fits their need
 * across 10 features, plus cost & time ranges per type.
 */
export function ProjectTypeComparison() {
  return (
    <Section id="compare" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="COMPARISON"
          number="S/20"
          sectionId="compare"
          title={
            <>
              WEBSITE vs APP <br className="hidden sm:block" />
              vs <span className="text-[var(--coral)]">BOT vs AI?</span>
            </>
          }
          description="Bingung pilih jenis proyek yang tepat? Bandingkan kemampuan masing-masing jenis di bawah. Kombinasi beberapa jenis juga umum—misalnya Website + Bot."
        />
      </div>

      {/* Cost & time summary cards */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {comparisonColumns.map((col) => (
          <div
            key={col.key}
            className={cn("relative nb-border-2 nb-shadow-sm p-4", accentBg[col.accent])}
          >
            <h3 className="font-display text-lg font-black uppercase tracking-tight text-ink sm:text-xl">
              {col.name}
            </h3>
            <p className="mt-1 font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/70">
              {col.tagline}
            </p>
            <div className="mt-3 space-y-1">
              <p className="font-display text-base font-black text-ink">{col.costRange}</p>
              <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
                {col.timeRange}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison matrix */}
      <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] border-b-[3px] border-ink" style={{ borderBottom: "3px solid var(--ink)" }}>
          <div className="p-3 bg-ink text-cream sm:p-4">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
              Fitur
            </p>
          </div>
          {comparisonColumns.map((col, i) => (
            <div
              key={col.key}
              className={cn(
                "p-3 sm:p-4",
                accentBg[col.accent],
                i === 0 ? "" : ""
              )}
              style={{ borderLeft: "3px solid var(--ink)" }}
            >
              <p className="font-display text-xs font-black uppercase tracking-tight text-ink sm:text-sm">
                {col.name}
              </p>
              <p className="mt-0.5 hidden font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/60 sm:block">
                {col.costRange}
              </p>
            </div>
          ))}
        </div>

        {/* Rows */}
        <ul>
          {comparisonRows.map((row, i) => (
            <li
              key={row.feature}
              className={cn(
                "grid grid-cols-[1.4fr_repeat(4,1fr)] border-b-2 border-ink/15",
                i % 2 === 1 && "bg-cream/40"
              )}
              style={{ borderBottom: i === comparisonRows.length - 1 ? "none" : "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
            >
              <div className="flex items-center gap-2 p-3 sm:p-4">
                <span className="font-mono-label text-[10px] font-bold tabular-nums text-ink/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-semibold text-ink sm:text-sm">{row.feature}</span>
              </div>
              {comparisonColumns.map((col, ci) => {
                const cell = row.cells[col.key] ?? "n/a";
                const meta = cellMeta[cell];
                return (
                  <div
                    key={col.key}
                    className={cn("grid place-items-center p-2 sm:p-3", meta.cellClass)}
                    style={{ borderLeft: "3px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
                    role="cell"
                    aria-label={`${col.name}: ${meta.label}`}
                  >
                    <span className="font-display text-base font-black sm:text-xl" aria-hidden>
                      {meta.symbol}
                    </span>
                    <span className="sr-only">{meta.label}</span>
                  </div>
                );
              })}
            </li>
          ))}
        </ul>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
          Legend:
        </span>
        {(["full", "partial", "none"] as ComparisonCell[]).map((lvl) => (
          <span key={lvl} className="inline-flex items-center gap-2">
            <span
              aria-hidden
              className={cn("grid h-6 w-6 place-items-center nb-border-2", cellMeta[lvl].cellClass)}
            >
              <span className="font-display text-sm font-black">{cellMeta[lvl].symbol}</span>
            </span>
            <span className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
              {cellMeta[lvl].label}
            </span>
          </span>
        ))}
        <DecorativeShape kind="plus" color="var(--cobalt)" rotate={45} className="ml-auto h-6 w-6 opacity-60" />
      </div>

      {/* Combo note */}
      <div className="mt-6 flex items-center gap-3 bg-[var(--yellow)] p-4 nb-border-2 nb-shadow-sm">
        <DecorativeShape kind="star" color="var(--ink)" rotate={12} className="h-6 w-6 shrink-0" />
        <p className="text-sm font-semibold text-ink">
          <span className="font-display font-black uppercase">Kombinasi umum:</span>{" "}
          Website + Bot (online presence + auto-reply), Web App + AI (sistem internal + asisten cerdas), atau Bot + AI (support otomatis dari basis pengetahuan).
        </p>
      </div>
    </Section>
  );
}
