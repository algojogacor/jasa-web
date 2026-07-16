import { responsibilityMatrix, type ResponsibilityRow } from "@/config/site";
import { Section, SectionHeader, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";

type Level = ResponsibilityRow["arya"];

const levelMeta: Record<Level, { label: string; symbol: string; cellClass: string }> = {
  full: {
    label: "Full",
    symbol: "●",
    cellClass: "bg-[var(--teal)] text-ink",
  },
  partial: {
    label: "Partial",
    symbol: "◐",
    cellClass: "bg-[var(--yellow)] text-ink",
  },
  none: {
    label: "—",
    symbol: "○",
    cellClass: "bg-cream text-ink/40",
  },
};

/**
 * ResponsibilityMatrix — who handles what.
 * Clarifies expectations: Arya vs Client responsibility per task.
 */
export function ResponsibilityMatrix() {
  return (
    <Section id="responsibilities" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="WHO HANDLES WHAT"
          number="S/18"
          title={
            <>
              SIAPA <br className="hidden sm:block" />
              <span className="text-[var(--teal)]">KERJAKAN APA?</span>
            </>
          }
          description="Supaya tidak ada kebingungan. Tabel ini memperjelas bagian yang saya tangani dan bagian yang tetap jadi tanggung jawab klien."
        />
      </div>

      <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-[1fr_140px_140px] border-b-[3px] border-ink" style={{ borderBottom: "3px solid var(--ink)" }}>
          <div className="p-4 bg-ink text-cream">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
              Tugas
            </p>
          </div>
          <div className="p-4 bg-[var(--cobalt)] text-white border-l-[3px] border-ink" style={{ borderLeft: "3px solid var(--ink)" }}>
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-white/80">
              Arya
            </p>
          </div>
          <div className="p-4 bg-[var(--coral)] text-ink border-l-[3px] border-ink" style={{ borderLeft: "3px solid var(--ink)" }}>
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/80">
              Klien
            </p>
          </div>
        </div>

        {/* Rows */}
        <ul>
          {responsibilityMatrix.map((row, i) => (
            <li
              key={row.task}
              className={cn(
                "grid grid-cols-[1fr_auto_auto] sm:grid-cols-[1fr_140px_140px] border-b-2 border-ink/15",
                i % 2 === 1 && "bg-cream/40"
              )}
              style={{ borderBottom: i === responsibilityMatrix.length - 1 ? "none" : "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
            >
              <div className="flex items-center gap-3 p-3 sm:p-4">
                <span className="font-mono-label text-[10px] font-bold tabular-nums text-ink/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold text-ink sm:text-base">{row.task}</span>
              </div>
              <ResponsibilityCell level={row.arya} side="arya" />
              <ResponsibilityCell level={row.client} side="client" />
            </li>
          ))}
        </ul>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
          Legend:
        </span>
        {(["full", "partial", "none"] as Level[]).map((lvl) => (
          <span key={lvl} className="inline-flex items-center gap-2">
            <span
              aria-hidden
              className={cn("grid h-6 w-6 place-items-center nb-border-2", levelMeta[lvl].cellClass)}
            >
              <span className="font-display text-sm font-black">{levelMeta[lvl].symbol}</span>
            </span>
            <span className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
              {lvl === "full" ? "Full tanggung jawab" : lvl === "partial" ? "Sebagian" : "Tanggung jawab pihak lain"}
            </span>
          </span>
        ))}
        <DecorativeShape kind="plus" color="var(--coral)" rotate={45} className="ml-auto h-6 w-6 opacity-60" />
      </div>
    </Section>
  );
}

function ResponsibilityCell({ level, side }: { level: Level; side: "arya" | "client" }) {
  const meta = levelMeta[level];
  return (
    <div
      className={cn(
        "grid place-items-center border-l-2 border-ink/15 p-3 sm:p-4",
        meta.cellClass
      )}
      style={{ borderLeft: "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
      role="cell"
      aria-label={`${side}: ${meta.label}`}
    >
      <span className="font-display text-lg font-black sm:text-xl" aria-hidden>
        {meta.symbol}
      </span>
      <span className="sr-only">{meta.label}</span>
    </div>
  );
}
