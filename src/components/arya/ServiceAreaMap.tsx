import { Section, SectionHeader, DecorativeShape, MonoTag } from "./primitives";
import { Map, MapControls, MapMarker, MapPopup } from "@/components/ui/map";

// Surabaya coordinates: [lng, lat]
const SURABAYA_CENTER = [112.7407, -7.2575] as [number, number];

const regions = [
  {
    name: "Indonesia",
    cities: ["Surabaya (base)", "Jakarta", "Bandung", "Yogyakarta", "Medan", "Makassar"],
    type: "Based in Surabaya",
    accent: "var(--teal)" as const,
  },
  {
    name: "Remote / Global",
    cities: ["Asia Tenggara", "Australia", "Eropa", "Amerika"],
    type: "Working remotely",
    accent: "var(--cobalt)" as const,
  },
];

/**
 * ServiceAreaMap — visual representation of service coverage.
 * Based in Surabaya, Indonesia + remote/global coverage.
 * Uses mapcn.dev Map component (MapLibre GL + CARTO basemap).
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
              BERAKAR DI SURABAYA, <br className="hidden sm:block" />
              <span className="text-[var(--teal)]">BEKERJA REMOTE.</span>
            </>
          }
          description="Berbasis di Surabaya, Indonesia. Bekerja dengan klien dari mana saja—lokal maupun internasional. Komunikasi via WhatsApp, email, atau platform yang kamu pilih."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Real map centered on Surabaya */}
        <article className="relative bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden">
          <div
            aria-hidden
            className="h-3 w-full"
            style={{ background: "var(--teal)", borderBottom: "3px solid var(--ink)" }}
          />
          <div className="p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-black uppercase tracking-tight text-ink">
                Surabaya · Base
              </h3>
              <MonoTag color="teal">● HQ</MonoTag>
            </div>
            <div className="h-[340px] w-full nb-border-2 overflow-hidden">
              <Map center={SURABAYA_CENTER} zoom={11}>
                <MapControls />
                <MapMarker longitude={SURABAYA_CENTER[0]} latitude={SURABAYA_CENTER[1]}>
                  <div
                    className="grid h-8 w-8 place-items-center bg-[var(--coral)] nb-border-2 nb-shadow font-display text-sm font-black text-ink"
                    style={{ transform: "translateY(-4px)" }}
                  >
                    A
                  </div>
                </MapMarker>
                <MapPopup
                  longitude={SURABAYA_CENTER[0]}
                  latitude={SURABAYA_CENTER[1]}
                  anchor="top"
                >
                  <div className="p-2">
                    <p className="font-display text-xs font-black uppercase">ARYA · Base</p>
                    <p className="font-mono-label text-[10px] text-ink/70">Surabaya, Indonesia</p>
                  </div>
                </MapPopup>
              </Map>
            </div>
            <p className="mt-3 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
              📍 Surabaya, Jawa Timur · UTC+7 (WIB)
            </p>
          </div>
        </article>

        {/* Coverage cards */}
        <div className="flex flex-col gap-4">
          {regions.map((region) => (
            <article
              key={region.name}
              className="relative bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden"
            >
              <div
                aria-hidden
                className="h-3 w-full"
                style={{ background: region.accent, borderBottom: "3px solid var(--ink)" }}
              />
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-black uppercase tracking-tight text-ink">
                    {region.name}
                  </h3>
                  <DecorativeShape
                    kind={region.name === "Indonesia" ? "blob" : "ring"}
                    color={region.accent}
                    rotate={12}
                    className="h-7 w-7"
                  />
                </div>
                <MonoTag color={region.name === "Indonesia" ? "teal" : "cobalt"}>
                  {region.type}
                </MonoTag>
                <ul className="mt-4 flex flex-wrap gap-2">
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
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Info cards */}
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
