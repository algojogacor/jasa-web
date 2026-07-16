import { trustStrip } from "@/config/site";

export function TrustStrip() {
  // Duplicate items for seamless marquee
  const items = [...trustStrip.items, ...trustStrip.items];
  return (
    <section
      aria-label="Layanan utama"
      className="relative border-y-[3px] border-ink bg-ink text-cream"
      style={{ borderTop: "3px solid var(--ink)", borderBottom: "3px solid var(--ink)" }}
    >
      <div className="overflow-hidden py-3">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="font-display text-lg font-bold uppercase tracking-wide sm:text-xl">
                {item}
              </span>
              <span aria-hidden className="text-[var(--yellow)]">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t-2 border-cream/20 bg-ink px-4 py-3 text-center">
        <p className="font-mono-label text-[10px] font-bold uppercase tracking-[0.22em] text-cream/70 sm:text-xs">
          {trustStrip.subtext}
        </p>
      </div>
    </section>
  );
}
