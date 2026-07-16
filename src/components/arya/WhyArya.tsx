import { whyArya } from "@/config/site";
import { Section, SectionHeader, DecorativeShape } from "./primitives";
import type { CSSProperties } from "react";

type ShapeKind =
  | "star"
  | "square"
  | "triangle"
  | "blob"
  | "ring"
  | "circle"
  | "plus"
  | "cross"
  | "dot-grid";

type RowStyle = {
  background: string;
  shapeColor: string;
  shapeKind: ShapeKind;
  shapeRotate: number;
};

// Alternating row treatments — off-white, cobalt-tint, off-white, yellow-tint.
// No fake metrics, just bold typography and breathing space.
const rowStyles: RowStyle[] = [
  {
    background: "var(--surface)",
    shapeColor: "var(--yellow)",
    shapeKind: "star",
    shapeRotate: -12,
  },
  {
    background: "color-mix(in srgb, var(--cobalt) 14%, var(--surface))",
    shapeColor: "var(--coral)",
    shapeKind: "blob",
    shapeRotate: 8,
  },
  {
    background: "var(--surface)",
    shapeColor: "var(--teal)",
    shapeKind: "triangle",
    shapeRotate: -8,
  },
  {
    background: "color-mix(in srgb, var(--yellow) 22%, var(--surface))",
    shapeColor: "var(--cobalt)",
    shapeKind: "ring",
    shapeRotate: 0,
  },
];

export function WhyArya() {
  return (
    <Section id="why" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-14">
        <SectionHeader
          eyebrow="REASONS"
          number="S/04"
          title={
            <>
              WHY WORK <br className="hidden sm:block" />
              WITH <span className="text-[var(--coral)]">ME?</span>
            </>
          }
          description="Empat alasan utama. Bukan janji marketing—cara kerja yang dipakai di setiap proyek."
        />
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        {whyArya.map((item, i) => (
          <WhyRow key={item.index} item={item} style={rowStyles[i % rowStyles.length]} />
        ))}
      </div>
    </Section>
  );
}

type WhyItem = (typeof whyArya)[number];

function WhyRow({ item, style }: { item: WhyItem; style: RowStyle }) {
  const rowStyle: CSSProperties = { backgroundColor: style.background };
  return (
    <article
      style={rowStyle}
      className="relative overflow-hidden nb-border-2 nb-shadow-lg"
    >
      {/* Decorative shape, hidden on tiny screens to avoid clutter */}
      <DecorativeShape
        kind={style.shapeKind}
        color={style.shapeColor}
        rotate={style.shapeRotate}
        className="absolute right-4 top-4 hidden h-16 w-16 opacity-90 sm:block lg:h-20 lg:w-20"
      />

      <div className="grid grid-cols-1 gap-2 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:py-12 sm:pl-10 sm:pr-12">
        {/* Huge number on the left */}
        <div
          className="font-display font-black uppercase leading-none text-[var(--ink)] text-[clamp(3.5rem,11vw,7rem)]"
          aria-hidden
        >
          {item.index}
        </div>

        {/* Title + description on the right */}
        <div className="flex flex-col gap-3 sm:max-w-2xl">
          <h3 className="font-display text-xl font-extrabold uppercase leading-tight tracking-tight text-ink sm:text-2xl md:text-3xl">
            {item.title}
          </h3>
          <p className="text-base leading-relaxed text-ink/80 sm:text-lg">
            {item.description}
          </p>
        </div>
      </div>

      {/* Accessible number for screen readers (visible number is aria-hidden) */}
      <span className="sr-only">Reason {item.index}</span>
    </article>
  );
}

export default WhyArya;
