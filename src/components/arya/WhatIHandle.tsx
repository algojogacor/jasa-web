import { whatIHandle } from "@/config/site";
import { Section, SectionHeader, DecorativeShape } from "./primitives";

/**
 * WhatIHandle — technical-document / structured-index layout.
 * Numbered index (01–15) in two columns on desktop, single column on mobile.
 * A 3px ink "spine" runs down the left edge of each column, with the number
 * badges sitting on the spine so items feel like a printed index.
 */
export function WhatIHandle() {
  return (
    <Section id="scope" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-14">
        <SectionHeader
          eyebrow="SCOPE"
          number="S/06"
          title={
            <>
              DARI IDE SAMPAI <br className="hidden sm:block" />
              SISTEMNYA <span className="text-[var(--teal)]">BERJALAN.</span>
            </>
          }
          description="Daftar hal yang ditangani sepanjang proyek. Bukan tahap terpisah—alur kerja yang menyatu dari awal hingga handover."
        />
      </div>

      <div className="relative">
        {/* Rotated decorative shape in corner — hidden on small screens */}
        <DecorativeShape
          kind="plus"
          color="var(--coral)"
          rotate={20}
          className="absolute -top-4 right-0 hidden h-12 w-12 opacity-90 sm:block"
        />

        {/* 2-column index. gap-y-0 so left borders of vertically adjacent
            cells merge into one continuous spine per column. */}
        <ol
          className="grid grid-cols-1 gap-x-12 gap-y-0 md:grid-cols-2"
          aria-label="Daftar hal yang ditangani"
        >
          {whatIHandle.map((item, i) => (
            <IndexRow
              key={i}
              index={String(i + 1).padStart(2, "0")}
              text={item}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
}

function IndexRow({ index, text }: { index: string; text: string }) {
  return (
    <li className="relative border-l-[3px] border-ink py-3 pl-6 pr-2 sm:py-4">
      {/* Number badge sitting on the spine */}
      <span
        className="absolute -left-[14px] top-3 grid h-7 w-7 place-items-center bg-cream nb-border-2 sm:top-4"
        aria-hidden
      >
        <span className="font-mono-label text-[10px] font-bold text-ink">
          {index}
        </span>
      </span>
      <p className="text-sm font-semibold leading-snug text-ink sm:text-base md:text-lg">
        {text}
      </p>
    </li>
  );
}

export default WhatIHandle;
