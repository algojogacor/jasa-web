import { techStack, type TechItem } from "@/config/site";
import { Section, SectionHeader, MonoTag, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";

const categoryColor: Record<TechItem["category"], string> = {
  Frontend: "var(--cobalt)",
  Backend: "var(--teal)",
  Bot: "var(--yellow)",
  AI: "var(--coral)",
  Infra: "var(--ink)",
};

/**
 * TechStack — honest tool catalogue grouped by category.
 * NOT a logo grid (avoids fake client logos). Each tool is a neobrutalism chip
 * colored by its category, with a short intro and a legend.
 */
export function TechStack() {
  const categories: TechItem["category"][] = ["Frontend", "Backend", "Bot", "AI", "Infra"];

  return (
    <Section id="stack" className="py-16 sm:py-24 bg-ink text-cream">
      <div className="mb-10 sm:mb-12">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-sm font-bold bg-cream text-ink px-2 py-1 nb-border-2 border-cream">
              S/04
            </span>
            <span className="font-mono-label text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-cream/70">
              TOOLBOX
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase leading-[0.95] tracking-tight text-[clamp(1.9rem,5vw,3.5rem)]">
            TOOLS YANG <br className="hidden sm:block" />
            <span className="text-[var(--yellow)]">DIPAKAI.</span>
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
            Bukan daftar logo untuk pamer. Ini teknologi yang benar-benar dipakai dan
            dipilih sesuai kebutuhan proyek—bukan satu teknologi untuk semua masalah.
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <span
            key={cat}
            className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-wider"
          >
            <span
              aria-hidden
              className="inline-block h-3 w-3 nb-border-2 border-cream"
              style={{ background: categoryColor[cat] }}
            />
            {cat}
          </span>
        ))}
      </div>

      {/* Grouped chips grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((cat) => {
          const items = techStack.filter((t) => t.category === cat);
          return (
            <div
              key={cat}
              className="relative bg-[var(--surface)] p-4 text-ink nb-border-2 nb-shadow-sm"
            >
              <div
                aria-hidden
                className="absolute left-0 top-0 h-2 w-full"
                style={{ background: categoryColor[cat] }}
              />
              <div className="mb-3 flex items-center justify-between pt-1">
                <h3 className="font-display text-sm font-black uppercase tracking-wide">
                  {cat}
                </h3>
                <span className="font-mono-label text-[10px] font-bold text-ink/50">
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="flex flex-col gap-1.5">
                {items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2 font-mono-label text-xs font-semibold"
                  >
                    <span
                      aria-hidden
                      className="inline-block h-2 w-2 shrink-0"
                      style={{ background: categoryColor[cat], border: "1.5px solid var(--ink)" }}
                    />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <DecorativeShape kind="star" color="var(--yellow)" className="h-6 w-6" />
        <MonoTag color="yellow">PRINSIP</MonoTag>
        <p className="font-mono-label text-xs text-cream/70 sm:text-sm">
          Pilih teknologi yang pas untuk masalahnya—bukan yang sedang tren.
        </p>
      </div>
    </Section>
  );
}
