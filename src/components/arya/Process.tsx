import { processSteps } from "@/config/site";
import { Section, SectionHeader, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";

/**
 * Process — four connected stages with a visible progress line.
 * Desktop: horizontal 4-step layout with a thick dashed ink line connecting
 *          the numbered circles.
 * Mobile:  vertical with a vertical dashed line on the left.
 * Accent colors alternate per step (cobalt → yellow → teal → coral).
 */
type Accent = "cobalt" | "yellow" | "teal" | "coral";

const stepAccents: Accent[] = ["cobalt", "yellow", "teal", "coral"];

const accentBgMap: Record<Accent, string> = {
  cobalt: "bg-[var(--cobalt)]",
  yellow: "bg-[var(--yellow)]",
  teal: "bg-[var(--teal)]",
  coral: "bg-[var(--coral)]",
};

const accentTextMap: Record<Accent, string> = {
  cobalt: "text-white",
  yellow: "text-ink",
  teal: "text-ink",
  coral: "text-ink",
};

export function Process() {
  return (
    <Section id="process" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-14">
        <SectionHeader
          eyebrow="HOW IT WORKS"
          number="S/08"
          title={
            <>
              CLEAR PROCESS. <br className="hidden sm:block" />
              NO <span className="text-[var(--cobalt)]">MYSTERY.</span>
            </>
          }
          description="Empat tahap yang sama untuk setiap proyek—dari obrolan pertama hingga sistem berjalan dan diserahkan."
        />
      </div>

      {/* Desktop: horizontal layout */}
      <div className="relative hidden md:block">
        {/* Connecting dashed line — sits behind the circles.
            Circle is h-20 (80px); its vertical center is at 40px (top-10). */}
        <div
          className="absolute left-0 right-0 top-10 border-t-4 border-dashed border-ink"
          aria-hidden
        />
        <DecorativeShape
          kind="plus"
          color="var(--coral)"
          rotate={20}
          className="absolute -top-6 right-0 h-10 w-10 opacity-90"
        />

        <ol className="grid grid-cols-4 gap-6">
          {processSteps.map((step, i) => (
            <StepHorizontal
              key={step.index}
              step={step}
              accent={stepAccents[i % stepAccents.length]}
            />
          ))}
        </ol>
      </div>

      {/* Mobile: vertical layout */}
      <div className="relative md:hidden">
        {/* Vertical dashed line at left-10 (40px) — matches circle center
            (circle at left-2=8px, width 64px → center at 40px). */}
        <div
          className="absolute bottom-8 left-10 top-8 border-l-4 border-dashed border-ink"
          aria-hidden
        />

        <ol className="flex flex-col gap-8">
          {processSteps.map((step, i) => (
            <StepVertical
              key={step.index}
              step={step}
              accent={stepAccents[i % stepAccents.length]}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}

type ProcessStep = (typeof processSteps)[number];

function StepCircle({
  index,
  accent,
  size = "lg",
  className,
}: {
  index: string;
  accent: Accent;
  size?: "lg" | "md";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "z-10 grid shrink-0 place-items-center font-display font-black nb-border-4 nb-shadow",
        accentBgMap[accent],
        accentTextMap[accent],
        size === "lg" ? "h-20 w-20 text-3xl" : "h-16 w-16 text-2xl",
        className
      )}
      aria-hidden
    >
      {index}
    </span>
  );
}

function StepHorizontal({
  step,
  accent,
}: {
  step: ProcessStep;
  accent: Accent;
}) {
  return (
    <li className="flex flex-col items-center gap-4 text-center">
      <StepCircle index={step.index} accent={accent} size="lg" className="relative" />
      <div className="flex flex-col gap-2">
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
          STAGE {step.index}
        </span>
        <h3 className="font-display text-lg font-black uppercase leading-tight tracking-tight text-ink sm:text-xl">
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
          {step.description}
        </p>
      </div>
    </li>
  );
}

function StepVertical({
  step,
  accent,
}: {
  step: ProcessStep;
  accent: Accent;
}) {
  // Circle is absolutely positioned at left-2 (8px), 64px wide → center at 40px,
  // which matches the vertical dashed line (left-10 = 40px).
  // Li has pl-20 (80px) so text starts past the circle's right edge (72px).
  return (
    <li className="relative pl-20">
      <StepCircle
        index={step.index}
        accent={accent}
        size="md"
        className="absolute left-2 top-0"
      />
      <div className="flex flex-col gap-1.5 pt-2">
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
          STAGE {step.index}
        </span>
        <h3 className="font-display text-lg font-black uppercase leading-tight tracking-tight text-ink">
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink/75">
          {step.description}
        </p>
      </div>
    </li>
  );
}

export default Process;
