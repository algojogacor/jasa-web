import { projectCategories } from "@/config/site";
import { Section, SectionHeader, MonoTag, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";
import { Check, AlertTriangle, FlaskConical } from "lucide-react";
import type { CSSProperties } from "react";

/**
 * ProjectCategories — three highly visible category blocks with DIFFERENT
 * visual treatments (not identical cards):
 *  1. CORE SERVICES      — teal-tinted solid block, "READY TO BUILD"
 *  2. CUSTOM SOLUTIONS   — offset/rotated yellow card, "REQUIRES TECHNICAL REVIEW"
 *  3. EXPERIMENTAL BUILDS — inverted ink background + cream text, "RESEARCH AND PROTOTYPE"
 *
 * Transparency-first: complex projects need assessment. Friendly, not incapable.
 */
export function ProjectCategories() {
  return (
    <Section id="categories" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-14">
        <SectionHeader
          eyebrow="CATEGORIES"
          number="S/07"
          title={
            <>
              PROJECT <br className="hidden sm:block" />
              <span className="text-[var(--teal)]">CATEGORIES</span>
            </>
          }
          description="Setiap proyek dikategorikan berdasarkan tingkat kepastian dan kompleksitasnya. Kompleks bukan berarti ditolak—tapi perlu pemeriksaan dulu."
        />
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        <CoreCategory />
        <CustomCategory />
        <ExperimentalCategory />
      </div>
    </Section>
  );
}

type Category = (typeof projectCategories)[number];

function ExamplesList({
  examples,
  bulletColor = "var(--ink)",
  textColor = "text-ink",
}: {
  examples: readonly string[];
  bulletColor?: string;
  textColor?: string;
}) {
  return (
    <ul className="flex flex-col gap-2">
      {examples.map((ex) => (
        <li key={ex} className="flex items-start gap-2.5">
          <span
            className="mt-2 h-2 w-2 shrink-0"
            style={{ backgroundColor: bulletColor, border: "1.5px solid var(--ink)" }}
            aria-hidden
          />
          <span className={cn("text-sm leading-snug sm:text-base", textColor)}>
            {ex}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- 1. CORE SERVICES — teal-tinted solid block ---------- */
function CoreCategory() {
  const cat: Category = projectCategories[0];
  const style: CSSProperties = {
    backgroundColor: "color-mix(in srgb, var(--teal) 22%, var(--surface))",
  };
  return (
    <article
      style={style}
      className="relative overflow-hidden nb-border-4 nb-shadow-lg p-6 sm:p-10"
    >
      <DecorativeShape
        kind="square"
        color="var(--teal)"
        rotate={12}
        className="absolute -right-3 -top-3 h-16 w-16 opacity-90 sm:right-6 sm:top-6 sm:h-20 sm:w-20"
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <MonoTag color="teal">
            <Check className="h-3 w-3" aria-hidden /> {cat.label}
          </MonoTag>
          <MonoTag color="cream">CATEGORY 01</MonoTag>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.2fr] md:gap-10">
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl md:text-4xl">
              {cat.title}
            </h3>
            <p className="text-base leading-relaxed text-ink/80 sm:text-lg">
              {cat.description}
            </p>
          </div>
          <div className="border-t-2 border-ink pt-4 md:border-t-0 md:border-l-2 md:pl-8 md:pt-0">
            <p className="mb-3 font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
              Examples
            </p>
            <ExamplesList examples={cat.examples} bulletColor="var(--teal)" />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- 2. CUSTOM SOLUTIONS — offset/rotated yellow card ---------- */
function CustomCategory() {
  const cat: Category = projectCategories[1];
  const style: CSSProperties = {
    backgroundColor: "color-mix(in srgb, var(--yellow) 32%, var(--surface))",
    transform: "rotate(-1deg)",
  };
  return (
    <article
      style={style}
      className="relative overflow-hidden nb-border-4 nb-shadow-lg p-6 sm:p-10"
    >
      <DecorativeShape
        kind="triangle"
        color="var(--ink)"
        rotate={-15}
        className="absolute -left-3 -bottom-3 h-14 w-14 opacity-90 sm:left-6 sm:bottom-6 sm:h-16 sm:w-16"
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <MonoTag color="yellow">
            <AlertTriangle className="h-3 w-3" aria-hidden /> {cat.label}
          </MonoTag>
          <MonoTag color="ink">CATEGORY 02</MonoTag>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
          <div className="border-t-2 border-ink pt-4 md:border-r-2 md:border-t-0 md:pr-8 md:pt-0">
            <p className="mb-3 font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
              Examples
            </p>
            <ExamplesList examples={cat.examples} bulletColor="var(--yellow)" />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl md:text-4xl">
              {cat.title}
            </h3>
            <p className="text-base leading-relaxed text-ink/80 sm:text-lg">
              {cat.description}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- 3. EXPERIMENTAL BUILDS — inverted (ink bg, cream text) ---------- */
function ExperimentalCategory() {
  const cat: Category = projectCategories[2];
  return (
    <article className="relative overflow-hidden bg-ink text-cream nb-border-4 nb-shadow-coral p-6 sm:p-10">
      <DecorativeShape
        kind="star"
        color="var(--coral)"
        rotate={8}
        className="absolute -right-3 -top-3 h-16 w-16 opacity-90 sm:right-6 sm:top-6 sm:h-20 sm:w-20"
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <MonoTag color="coral">
            <FlaskConical className="h-3 w-3" aria-hidden /> {cat.label}
          </MonoTag>
          <MonoTag color="cream">CATEGORY 03</MonoTag>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.2fr] md:gap-10">
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight sm:text-3xl md:text-4xl">
              {cat.title}
            </h3>
            <p className="text-base leading-relaxed text-cream/80 sm:text-lg">
              {cat.description}
            </p>
          </div>
          <div className="border-t-2 border-cream/40 pt-4 md:border-t-0 md:border-l-2 md:border-cream/40 md:pl-8 md:pt-0">
            <p className="mb-3 font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-cream/60">
              Examples
            </p>
            <ExamplesList
              examples={cat.examples}
              bulletColor="var(--coral)"
              textColor="text-cream/90"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCategories;
