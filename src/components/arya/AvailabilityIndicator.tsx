import { availability, siteConfig } from "@/config/site";
import { DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";

/**
 * AvailabilityIndicator — honest capacity display.
 * Shows slots taken / total for the current month + next open slot.
 * Configurable via site.ts (availability object).
 */
export function AvailabilityIndicator({
  variant = "full",
  className,
}: {
  variant?: "full" | "compact";
  className?: string;
}) {
  const open = availability.slotsPerMonth - availability.slotsTaken;
  const pct = (availability.slotsTaken / availability.slotsPerMonth) * 100;
  const isFull = open <= 0;
  const isLow = open === 1;

  const dotColor = isFull ? "var(--coral)" : isLow ? "var(--yellow)" : "var(--teal)";

  if (variant === "compact") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 px-3 py-1.5 font-mono-label text-xs font-bold uppercase tracking-wider nb-border-2",
          isFull ? "bg-[var(--coral)] text-ink" : "bg-ink text-cream",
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

  return (
    <div className={cn("relative bg-[var(--surface)] nb-border-2 nb-shadow-sm p-4", className)}>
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
          <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/70">
            Current capacity
          </span>
        </div>
        <DecorativeShape kind="plus" color="var(--ink)" rotate={45} className="h-4 w-4 opacity-30" />
      </div>

      <div className="flex items-baseline gap-2">
        <span className="font-display text-3xl font-black leading-none">
          {isFull ? "0" : open}
        </span>
        <span className="font-mono-label text-sm font-bold text-ink/60">
          / {availability.slotsPerMonth} slots
        </span>
      </div>
      <p className="mt-1 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
        {availability.currentMonth}
      </p>

      {/* Capacity bar */}
      <div className="mt-3 h-2.5 w-full bg-cream nb-border-2 overflow-hidden">
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${pct}%`, background: dotColor }}
        />
      </div>

      <p className="mt-2 text-xs font-semibold text-ink/70">
        {isFull
          ? `Penuh bulan ini. Slot berikutnya: ${availability.nextOpenSlot}.`
          : isLow
          ? `Tersisa 1 slot bulan ini.`
          : `Tersedia ${open} slot bulan ini.`}
      </p>
    </div>
  );
}
