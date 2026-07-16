"use client";

import { useState } from "react";
import { buildItems } from "@/config/site";
import { Section, SectionHeader, MonoTag } from "./primitives";
import { cn } from "@/lib/utils";

const categoryColors: Record<string, "cobalt" | "yellow" | "teal" | "coral"> = {
  Website: "cobalt",
  System: "teal",
  Bot: "yellow",
  AI: "coral",
  Automation: "cobalt",
};

export function BuildIndex() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const active = buildItems[activeIndex];

  return (
    <Section id="build" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="mb-10 sm:mb-14">
        <SectionHeader
          eyebrow="INDEX / 18 ITEMS"
          number="S/02"
          title={
            <>
              WHAT CAN <br className="hidden sm:block" />
              WE <span className="text-[var(--coral)]">BUILD?</span>
            </>
          }
          description="Daftar jenis proyek yang bisa dikerjakan. Arahkan kursor atau ketuk baris untuk melihat detailnya."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        {/* Interactive list */}
        <ul
          className="flex flex-col divide-y-2 divide-ink/15 border-t-2 border-ink/15"
          style={{ borderTop: "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
        >
          {buildItems.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <li key={item.index}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                  aria-expanded={isActive}
                  className="group flex w-full items-center gap-3 py-4 text-left sm:gap-4 sm:py-5"
                >
                  <span
                    className={cn(
                      "font-mono-label text-xs font-bold tabular-nums transition-colors sm:text-sm",
                      isActive ? "text-[var(--cobalt)]" : "text-ink/60"
                    )}
                  >
                    {item.index}
                  </span>
                  <span
                    className={cn(
                      "font-display text-lg font-extrabold uppercase tracking-tight transition-all duration-150 sm:text-2xl md:text-3xl",
                      isActive
                        ? "translate-x-1 text-ink"
                        : "text-ink/70 group-hover:translate-x-1 group-hover:text-ink"
                    )}
                  >
                    {item.name}
                  </span>
                  <span
                    className={cn(
                      "ml-auto hidden font-mono-label text-[9px] font-bold uppercase tracking-wider transition-opacity sm:inline",
                      isActive ? "text-ink/60 opacity-100" : "text-ink/40 opacity-0 group-hover:opacity-100"
                    )}
                  >
                    {item.category}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "h-2.5 w-2.5 shrink-0 rounded-full transition-all",
                      isActive ? "scale-125 bg-[var(--coral)]" : "bg-ink/25 group-hover:bg-ink/40"
                    )}
                    style={{ border: "2px solid var(--ink)" }}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Detail panel */}
        <aside
          className="sticky top-24 h-fit bg-[var(--surface)] nb-border-4 nb-shadow-lg p-6 sm:p-7"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-label text-sm font-bold tabular-nums text-ink/50">
              {active.index} / 18
            </span>
            <MonoTag color={categoryColors[active.category]}>{active.category}</MonoTag>
          </div>

          <h3 className="mt-4 font-display text-2xl font-black uppercase leading-tight tracking-tight sm:text-3xl">
            {active.name}
          </h3>

          {/* Mini geometric illustration per category */}
          <div className="my-5">
            <BuildIllustration category={active.category} />
          </div>

          <div className="space-y-3">
            <div>
              <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
                Penjelasan
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink/80">{active.explanation}</p>
            </div>
            <div>
              <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
                Contoh penggunaan
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{active.useCase}</p>
            </div>
          </div>

          {/* Meta footer */}
          <div className="mt-5 grid grid-cols-2 gap-0 nb-border-2 bg-cream">
            <div className="border-r-2 border-ink p-2.5" style={{ borderRight: "2px solid var(--ink)" }}>
              <p className="font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/50">
                Output
              </p>
              <p className="mt-0.5 font-display text-xs font-bold uppercase text-ink">
                {active.category === "Website" ? "Live site" : active.category === "System" ? "Web app" : active.category === "Bot" ? "Running bot" : active.category === "AI" ? "AI feature" : "Workflow"}
              </p>
            </div>
            <div className="p-2.5">
              <p className="font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/50">
                Layanan
              </p>
              <p className="mt-0.5 font-display text-xs font-bold uppercase text-ink">
                {active.category === "Website" ? "01 / 02" : active.category === "System" ? "01 / 05" : active.category === "Bot" ? "03" : active.category === "AI" ? "04" : "05"}
              </p>
            </div>
          </div>

          <a
            href="#start-project"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-ink px-4 py-3 font-display text-xs font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow-sm nb-pressable-sm"
          >
            Bahas proyek ini ↗
          </a>
        </aside>
      </div>
    </Section>
  );
}

function BuildIllustration({ category }: { category: string }) {
  const colorMap: Record<string, string> = {
    Website: "var(--cobalt)",
    System: "var(--teal)",
    Bot: "var(--yellow)",
    AI: "var(--coral)",
    Automation: "var(--cobalt)",
  };
  const color = colorMap[category] ?? "var(--yellow)";

  return (
    <div
      className="grid h-28 place-items-center nb-border-2 nb-shadow-sm"
      style={{ background: color }}
    >
      <svg viewBox="0 0 80 60" className="h-20 w-24" aria-hidden>
        {category === "Website" && (
          <>
            <rect x="10" y="10" width="60" height="40" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
            <path d="M10 20 H70" stroke="var(--ink)" strokeWidth="3" />
            <circle cx="16" cy="15" r="1.8" fill="var(--ink)" />
            <circle cx="22" cy="15" r="1.8" fill="var(--ink)" />
            <rect x="16" y="28" width="20" height="4" fill="var(--ink)" />
            <rect x="16" y="36" width="40" height="3" fill="var(--ink)" opacity="0.4" />
          </>
        )}
        {category === "System" && (
          <>
            <rect x="8" y="14" width="64" height="34" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
            <rect x="14" y="20" width="14" height="22" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="33" y="20" width="14" height="10" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="33" y="33" width="14" height="9" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="52" y="20" width="14" height="22" fill="var(--ink)" opacity="0.2" stroke="var(--ink)" strokeWidth="2" />
          </>
        )}
        {category === "Bot" && (
          <>
            <rect x="22" y="18" width="36" height="28" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
            <circle cx="32" cy="30" r="3" fill="var(--ink)" />
            <circle cx="48" cy="30" r="3" fill="var(--ink)" />
            <path d="M32 38 Q40 42 48 38" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="33" y="10" width="14" height="8" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.5" />
            <circle cx="40" cy="6" r="3" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
          </>
        )}
        {category === "AI" && (
          <>
            <path
              d="M40 8 L47 26 L66 28 L52 40 L57 58 L40 48 L23 58 L28 40 L14 28 L33 26 Z"
              fill="var(--yellow)"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="40" cy="34" r="5" fill="var(--ink)" />
          </>
        )}
        {category === "Automation" && (
          <>
            <rect x="8" y="26" width="16" height="14" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
            <path d="M24 33 H38" stroke="var(--ink)" strokeWidth="3" strokeDasharray="4 3" />
            <path d="M36 28 L44 33 L36 38" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
            <rect x="44" y="26" width="16" height="14" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
            <path d="M60 33 H70" stroke="var(--ink)" strokeWidth="3" strokeDasharray="4 3" />
            <circle cx="74" cy="33" r="3" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
          </>
        )}
      </svg>
    </div>
  );
}
