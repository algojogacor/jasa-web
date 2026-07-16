import { changelog, showChangelog, type ChangelogEntry } from "@/config/site";
import { Section, MonoTag, DecorativeShape } from "./primitives";
import { SubscribeToUpdates } from "./SubscribeToUpdates";
import { cn } from "@/lib/utils";

const typeMeta: Record<ChangelogEntry["type"], { label: string; color: "teal" | "yellow" | "coral" | "cobalt" | "ink" }> = {
  feature: { label: "NEW", color: "teal" },
  fix: { label: "FIX", color: "coral" },
  improve: { label: "IMPROVE", color: "yellow" },
  note: { label: "NOTE", color: "cobalt" },
};

/**
 * ChangelogStrip — honest, configurable recent-updates display.
 * Shows the site is actively maintained. Hidden when showChangelog is false.
 * Placed near the footer as a compact horizontal strip.
 */
export function ChangelogStrip() {
  if (!showChangelog) return null;

  const recent = changelog.slice(0, 5);

  return (
    <Section id="changelog" className="py-10 sm:py-14">
      <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden">
        {/* Header */}
        <div
          className="flex items-center justify-between gap-3 border-b-[3px] border-ink bg-ink px-5 py-3 text-cream"
          style={{ borderBottom: "3px solid var(--ink)" }}
        >
          <div className="flex items-center gap-3">
            <DecorativeShape kind="star" color="var(--yellow)" rotate={12} className="h-5 w-5" />
            <h2 className="font-display text-base font-black uppercase tracking-wide sm:text-lg">
              Recent Updates
            </h2>
          </div>
          <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
            {changelog.length} entries · latest {changelog[0]?.version}
          </span>
        </div>

        {/* Entries — horizontal scroll on mobile, grid on desktop */}
        <ul className="flex gap-0 overflow-x-auto p-0 sm:grid sm:grid-cols-5 sm:overflow-visible">
          {recent.map((entry, i) => {
            const meta = typeMeta[entry.type];
            const date = new Date(entry.date);
            const dateStr = date.toLocaleDateString("id-ID", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            });
            return (
              <li
                key={entry.version}
                className={cn(
                  "min-w-[220px] flex-1 border-r-2 border-ink/15 p-4 last:border-r-0 sm:min-w-0",
                  i !== recent.length - 1 && "border-r-2"
                )}
                style={{ borderRight: i === recent.length - 1 ? "none" : "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <MonoTag color={meta.color}>{meta.label}</MonoTag>
                  <span className="font-mono-label text-[10px] font-bold tabular-nums text-ink/50">
                    {entry.version}
                  </span>
                </div>
                <p className="font-display text-sm font-bold leading-tight text-ink">
                  {entry.title}
                </p>
                <p className="mt-2 font-mono-label text-[10px] font-semibold uppercase tracking-wider text-ink/50">
                  {dateStr}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Subtle note + subscribe */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/40">
          ◆ Situs ini aktif diperbarui. Perubahan terbaru di atas.
        </p>
        <SubscribeToUpdates />
      </div>
    </Section>
  );
}
