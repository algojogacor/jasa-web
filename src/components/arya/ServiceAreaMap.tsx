import { siteConfig } from "@/config/site";
import { Section, SectionHeader, DecorativeShape, MonoTag } from "./primitives";
import { cn } from "@/lib/utils";

const regions = [
  {
    name: "Indonesia",
    cities: ["Jakarta", "Bandung", "Surabaya", "Yogyakarta", "Medan", "Makassar"],
    type: "Based here",
    accent: "var(--teal)",
  },
  {
    name: "Remote / Global",
    cities: ["Asia Tenggara", "Australia", "Eropa", "Amerika"],
    type: "Working remotely",
    accent: "var(--cobalt)",
  },
];

/**
 * ServiceAreaMap — visual representation of service coverage.
 * NOT a real geographic map (avoids fake geo data). Shows Indonesia-based
 * + remote/global coverage with city/region chips + honest timezone note.
 */
export function ServiceAreaMap() {
  return (
    <Section id="service-area" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="COVERAGE"
          number="S/21"
          sectionId="service-area"
          title={
            <>
              BERAKAR DI INDONESIA, <br className="hidden sm:block" />
              <span className="text-[var(--teal)]">BEKERJA REMOTE.</span>
            </>
          }
          description="Berbasis di Indonesia, bekerja dengan klien dari mana saja. Komunikasi via WhatsApp, email, atau platform yang kamu pilih."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {regions.map((region) => (
          <article
            key={region.name}
            className="relative bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden"
          >
            {/* Top accent bar */}
            <div
              aria-hidden
              className="h-3 w-full"
              style={{ background: region.accent, borderBottom: "3px solid var(--ink)" }}
            />

            <div className="p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-black uppercase tracking-tight text-ink sm:text-3xl">
                  {region.name}
                </h3>
                <DecorativeShape
                  kind={region.name === "Indonesia" ? "blob" : "ring"}
                  color={region.accent}
                  rotate={12}
                  className="h-8 w-8"
                />
              </div>
              <MonoTag color={region.name === "Indonesia" ? "teal" : "cobalt"}>
                {region.type}
              </MonoTag>

              {/* City/region chips */}
              <ul className="mt-5 flex flex-wrap gap-2">
                {region.cities.map((city) => (
                  <li
                    key={city}
                    className="inline-flex items-center gap-1.5 bg-cream px-2.5 py-1.5 font-mono-label text-[11px] font-bold uppercase tracking-wider text-ink nb-border-2"
                  >
                    <span
                      aria-hidden
                      className="inline-block h-2 w-2"
                      style={{ background: region.accent, border: "1.5px solid var(--ink)" }}
                    />
                    {city}
                  </li>
                ))}
              </ul>

              {/* Mini abstract map illustration */}
              <div className="mt-5 nb-border-2 bg-cream p-3">
                <svg
                  viewBox="0 0 200 80"
                  className="h-auto w-full"
                  role="presentation"
                  aria-hidden
                >
                  {region.name === "Indonesia" ? (
                    <>
                      {/* Stylized Indonesia islands */}
                      <path
                        d="M20 35 Q30 30 40 35 Q45 40 50 38 L60 40 Q55 45 50 43 L40 45 Q35 48 30 45 Z"
                        fill={region.accent}
                        stroke="var(--ink)"
                        strokeWidth="2"
                      />
                      <path
                        d="M70 30 Q85 25 100 32 Q110 36 120 34 L130 38 Q120 42 110 40 L100 42 Q85 40 75 38 Z"
                        fill={region.accent}
                        stroke="var(--ink)"
                        strokeWidth="2"
                      />
                      <path
                        d="M140 40 Q155 35 170 42 Q180 46 185 44 L180 48 Q170 50 160 48 Z"
                        fill={region.accent}
                        stroke="var(--ink)"
                        strokeWidth="2"
                      />
                      {/* Connection dots */}
                      <circle cx="50" cy="38" r="2" fill="var(--coral)" stroke="var(--ink)" strokeWidth="1" />
                      <circle cx="110" cy="36" r="2" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1" />
                      <circle cx="170" cy="44" r="2" fill="var(--coral)" stroke="var(--ink)" strokeWidth="1" />
                    </>
                  ) : (
                    <>
                      {/* Stylized globe/remote */}
                      <circle
                        cx="100"
                        cy="40"
                        r="28"
                        fill="none"
                        stroke="var(--ink)"
                        strokeWidth="2"
                      />
                      <ellipse
                        cx="100"
                        cy="40"
                        rx="28"
                        ry="12"
                        fill="none"
                        stroke="var(--ink)"
                        strokeWidth="1.5"
                      />
                      <ellipse
                        cx="100"
                        cy="40"
                        rx="12"
                        ry="28"
                        fill="none"
                        stroke="var(--ink)"
                        strokeWidth="1.5"
                      />
                      <line x1="72" y1="40" x2="128" y2="40" stroke="var(--ink)" strokeWidth="1.5" />
                      <line x1="100" y1="12" x2="100" y2="68" stroke="var(--ink)" strokeWidth="1.5" />
                      {/* Connection dots around globe */}
                      <circle cx="80" cy="25" r="2.5" fill={region.accent} stroke="var(--ink)" strokeWidth="1.5" />
                      <circle cx="125" cy="30" r="2.5" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.5" />
                      <circle cx="115" cy="55" r="2.5" fill="var(--coral)" stroke="var(--ink)" strokeWidth="1.5" />
                    </>
                  )}
                </svg>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Timezone + communication note */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="bg-[var(--surface)] nb-border-2 nb-shadow-sm p-4">
          <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
            Zona waktu
          </p>
          <p className="mt-1 font-display text-lg font-black uppercase text-ink">
            WIB (UTC+7)
          </p>
        </div>
        <div className="bg-[var(--surface)] nb-border-2 nb-shadow-sm p-4">
          <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
            Komunikasi
          </p>
          <p className="mt-1 font-display text-lg font-black uppercase text-ink">
            WA · Email · Chat
          </p>
        </div>
        <div className="bg-[var(--surface)] nb-border-2 nb-shadow-sm p-4">
          <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
            Bahasa
          </p>
          <p className="mt-1 font-display text-lg font-black uppercase text-ink">
            ID · EN
          </p>
        </div>
      </div>
    </Section>
  );
}
