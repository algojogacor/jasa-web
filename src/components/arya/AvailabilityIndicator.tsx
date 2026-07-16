import { availability } from "@/config/site";
import { DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";

/**
 * AvailabilityIndicator — honest capacity display.
 * Shows slots taken / total for the current month + next open slot.
 * Configurable via site.ts (availability object).
 *
 * tone: "light" (default, for cream/surface backgrounds) or "dark" (for ink backgrounds).
 */
export function AvailabilityIndicator({
  variant = "full",
  tone = "light",
  className,
}: {
  variant?: "full" | "compact";
  tone?: "light" | "dark";
  className?: string;
}) {
  const open = availability.slotsPerMonth - availability.slotsTaken;
  const pct = (availability.slotsTaken / availability.slotsPerMonth) * 100;
  const isFull = open <= 0;
  const isLow = open === 1;

  const dotColor = isFull ? "var(--coral)" : isLow ? "var(--yellow)" : "var(--teal)";

  // Tone-based class maps
  const compactBg = tone === "dark"
    ? isFull
      ? "bg-[var(--coral)] text-ink"
      : "bg-cream text-ink"
    : isFull
      ? "bg-[var(--coral)] text-ink"
      : "bg-ink text-cream";

  if (variant === "compact") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 px-3 py-1.5 font-mono-label text-xs font-bold uppercase tracking-wider nb-border-2",
          compactBg,
          className
        )}
      >
        <span
          aria-hidden
          className="relative inline-flex h-2 w-2"
        >
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
            style={{ background: dotColor }}
          />
          <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: dotColor }} />
        </span>
        {isFull
          ? `BOOKED · NEXT ${availability.nextOpenSlot}`
          : `${open}/${availability.slotsPerMonth} SLOTS · ${availability.currentMonth}`}
      </span>
    );
  }

  const surfaceBg = tone === "dark" ? "bg-[#1d1c18] text-cream" : "bg-[var(--surface)] text-ink";
  const labelMuted = tone === "dark" ? "text-cream/60" : "text-ink/70";
  const labelFaint = tone === "dark" ? "text-cream/50" : "text-ink/50";
  const barTrack = tone === "dark" ? "bg-cream/10" : "bg-cream";
  const bodyText = tone === "dark" ? "text-cream/75" : "text-ink/70";

  return (
    <div className={cn("relative nb-border-2 nb-shadow-sm p-4", surfaceBg, className)}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="relative inline-flex h-2.5 w-2.5"
          >
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
              style={{ background: dotColor }}
            />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: dotColor }} />
          </span>
          <span className={cn("font-mono-label text-[10px] font-bold uppercase tracking-wider", labelMuted)}>
            Current capacity
          </span>
        </div>
        <DecorativeShape kind="plus" color={tone === "dark" ? "var(--cream)" : "var(--ink)"} rotate={45} className="h-4 w-4 opacity-30" />
      </div>

      <div className="flex items-baseline gap-2">
        <span className="font-display text-3xl font-black leading-none">
          {isFull ? "0" : open}
        </span>
        <span className={cn("font-mono-label text-sm font-bold", labelFaint)}>
          / {availability.slotsPerMonth} slots
        </span>
      </div>
      <p className={cn("mt-1 font-mono-label text-[10px] font-bold uppercase tracking-wider", labelFaint)}>
        {availability.currentMonth}
      </p>

      {/* Capacity bar */}
      <div className={cn("mt-3 h-2.5 w-full nb-border-2 overflow-hidden", barTrack)}>
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${pct}%`, background: dotColor }}
        />
      </div>

      <p className={cn("mt-2 text-xs font-semibold", bodyText)}>
        {isFull
          ? `Penuh bulan ini. Slot berikutnya: ${availability.nextOpenSlot}.`
          : isLow
          ? `Tersisa 1 slot bulan ini.`
          : `Tersedia ${open} slot bulan ini.`}
      </p>
    </div>
  );
}
