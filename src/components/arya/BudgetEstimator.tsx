"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Clock, Wallet, Copy, Check } from "lucide-react";
import {
  estimateProjectTypes,
  estimateFeatures,
  estimateTimelineOptions,
  estimateDisclaimer,
} from "@/config/site";
import { Section, SectionHeader, MonoTag, DecorativeShape } from "./primitives";
import { useToast } from "@/hooks/use-toast";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * BudgetEstimator — interactive rough-estimate widget.
 * Honest: clearly marked as a rough estimate, not a quote.
 * Picks project type + features + timeline → computes a range.
 */
export function BudgetEstimator() {
  const [projectType, setProjectType] = useState(estimateProjectTypes[1].key);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["database", "wa"]);
  const [timeline, setTimeline] = useState<(typeof estimateTimelineOptions)[number]["key"]>("normal");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const result = useMemo(() => {
    const pt = estimateProjectTypes.find((p) => p.key === projectType)!;
    const feats = estimateFeatures.filter((f) => selectedFeatures.includes(f.key));
    const tl = estimateTimelineOptions.find((t) => t.key === timeline)!;

    const baseCost = pt.base;
    const featsCost = feats.reduce((sum, f) => sum + f.addCost, 0);
    const baseDays = pt.days;
    const featsDays = feats.reduce((sum, f) => sum + f.addDays, 0);

    const subtotalCost = baseCost + featsCost;
    const subtotalDays = baseDays + featsDays;

    const costLow = subtotalCost * tl.multiplier * 0.85;
    const costHigh = subtotalCost * tl.multiplier * 1.25;
    const daysLow = Math.round(subtotalDays * 0.9);
    const daysHigh = Math.round(subtotalDays * 1.3);

    return {
      costLow: Math.round(costLow * 10) / 10,
      costHigh: Math.round(costHigh * 10) / 10,
      daysLow,
      daysHigh,
      featCount: feats.length,
    };
  }, [projectType, selectedFeatures, timeline]);

  function toggleFeature(key: string) {
    setSelectedFeatures((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  function reset() {
    setProjectType(estimateProjectTypes[1].key);
    setSelectedFeatures([]);
    setTimeline("normal");
  }

  const estimateText = `ARYA — Perkiraan Proyek
Jenis: ${estimateProjectTypes.find((p) => p.key === projectType)?.label}
Fitur: ${
    estimateFeatures
      .filter((f) => selectedFeatures.includes(f.key))
      .map((f) => f.label)
      .join(", ") || "—"
  }
Timeline: ${estimateTimelineOptions.find((t) => t.key === timeline)?.label}
Perkiraan biaya: Rp ${result.costLow}–${result.costHigh} jt
Perkiraan waktu: ${result.daysLow}–${result.daysHigh} hari

(estimasi kasar, bukan harga final)`;

  async function copyEstimate() {
    try {
      await navigator.clipboard.writeText(estimateText);
      setCopied(true);
      track("estimate_copied", { projectType, features: selectedFeatures.length, timeline });
      toast({
        title: "Estimasi disalin!",
        description: "Ringkasan estimasi sudah di clipboard. Tempel ke WhatsApp atau email.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: select-and-copy via textarea
      const ta = document.createElement("textarea");
      ta.value = estimateText;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        toast({
          title: "Estimasi disalin!",
          description: "Ringkasan estimasi sudah di clipboard.",
        });
        setTimeout(() => setCopied(false), 2000);
      } catch {
        toast({
          title: "Gagal menyalin",
          description: "Salin manual atau gunakan tombol WhatsApp.",
          variant: "destructive",
        });
      }
      document.body.removeChild(ta);
    }
  }

  const waMessage = encodeURIComponent(
    `Halo Arya, saya ingin estimasi proyek.\n\nJenis: ${
      estimateProjectTypes.find((p) => p.key === projectType)?.label
    }\nFitur: ${
      estimateFeatures
        .filter((f) => selectedFeatures.includes(f.key))
        .map((f) => f.label)
        .join(", ") || "—"
    }\nTimeline: ${estimateTimelineOptions.find((t) => t.key === timeline)?.label}\nPerkiraan dari kalkulator: Rp ${result.costLow}–${result.costHigh} jt / ${result.daysLow}–${result.daysHigh} hari\n\nMohon info lebih lanjut setelah brief.`
  );

  return (
    <Section id="estimator" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="ROUGH ESTIMATE"
          number="S/17"
          title={
            <>
              KALKULATOR <br className="hidden sm:block" />
              <span className="text-[var(--cobalt)]">PERKIRAAN.</span>
            </>
          }
          description="Pilih jenis proyek, fitur, dan timeline untuk mendapatkan gambaran kasar. Bukan harga final—estimasi akurat diberikan setelah brief."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Controls */}
        <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg p-6 sm:p-7">
          {/* Project type */}
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
                01 / Jenis proyek
              </h3>
              <span className="font-mono-label text-[10px] text-ink/40">pilih satu</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {estimateProjectTypes.map((pt) => {
                const isActive = projectType === pt.key;
                return (
                  <button
                    key={pt.key}
                    type="button"
                    onClick={() => setProjectType(pt.key)}
                    aria-pressed={isActive}
                    className={cn(
                      "px-3 py-3 text-left font-display text-xs font-bold uppercase tracking-wide nb-border-2 transition-all sm:text-sm",
                      isActive
                        ? "bg-ink text-cream nb-shadow-sm"
                        : "bg-cream text-ink hover:bg-[var(--yellow)] hover:-translate-x-0.5 hover:-translate-y-0.5"
                    )}
                  >
                    {pt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Features */}
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
                02 / Fitur tambahan
              </h3>
              <span className="font-mono-label text-[10px] text-ink/40">
                {selectedFeatures.length} dipilih
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {estimateFeatures.map((f) => {
                const isActive = selectedFeatures.includes(f.key);
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => toggleFeature(f.key)}
                    aria-pressed={isActive}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2.5 text-left font-mono-label text-[11px] font-semibold nb-border-2 transition-all sm:text-xs",
                      isActive
                        ? "bg-[var(--teal)] text-ink nb-shadow-sm"
                        : "bg-cream text-ink/70 hover:bg-cream hover:-translate-x-0.5 hover:-translate-y-0.5 hover:text-ink"
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-4 w-4 shrink-0 place-items-center nb-border-2",
                        isActive ? "bg-ink" : "bg-cream"
                      )}
                    >
                      {isActive && (
                        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden>
                          <path d="M2 6 L5 9 L10 3" fill="none" stroke="var(--teal)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                    <span className="flex-1">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
                03 / Timeline
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {estimateTimelineOptions.map((t) => {
                const isActive = timeline === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTimeline(t.key)}
                    aria-pressed={isActive}
                    className={cn(
                      "px-2 py-3 text-center font-display text-[11px] font-bold uppercase tracking-wide nb-border-2 transition-all sm:text-xs",
                      isActive
                        ? "bg-[var(--coral)] text-ink nb-shadow-sm"
                        : "bg-cream text-ink hover:-translate-x-0.5 hover:-translate-y-0.5"
                    )}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink/60 hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
          </button>
        </div>

        {/* Result */}
        <aside className="flex flex-col gap-4">
          <div className="relative bg-ink p-6 nb-border-4 nb-shadow-lg text-cream">
            <DecorativeShape
              kind="star"
              color="var(--yellow)"
              rotate={12}
              className="absolute -right-2 -top-2 h-8 w-8"
            />
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
              Perkiraan kasar
            </p>
            <div className="mt-3">
              <div className="flex items-baseline gap-2">
                <Wallet className="h-5 w-5 text-[var(--yellow)]" aria-hidden />
                <p className="font-mono-label text-xs font-bold uppercase text-cream/70">Biaya</p>
              </div>
              <p className="mt-1 font-display text-3xl font-black leading-none sm:text-4xl">
                Rp {result.costLow}
                <span className="text-[var(--yellow)]">–</span>
                {result.costHigh}
                <span className="ml-1 font-mono-label text-base font-bold text-cream/60">jt</span>
              </p>
            </div>
            <div className="mt-4 border-t-2 border-cream/20 pt-4" style={{ borderTop: "2px solid color-mix(in srgb, var(--cream) 20%, transparent)" }}>
              <div className="flex items-baseline gap-2">
                <Clock className="h-5 w-5 text-[var(--teal)]" aria-hidden />
                <p className="font-mono-label text-xs font-bold uppercase text-cream/70">Waktu</p>
              </div>
              <p className="mt-1 font-display text-2xl font-black leading-none sm:text-3xl">
                {result.daysLow}
                <span className="text-[var(--teal)]">–</span>
                {result.daysHigh}
                <span className="ml-1 font-mono-label text-sm font-bold text-cream/60">hari</span>
              </p>
            </div>
          </div>

          <div className="bg-[var(--yellow)] p-4 nb-border-2 nb-shadow-sm">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/70">
              Ringkasan
            </p>
            <ul className="mt-2 space-y-1 font-mono-label text-xs font-semibold text-ink">
              <li>• {estimateProjectTypes.find((p) => p.key === projectType)?.label}</li>
              <li>• {result.featCount} fitur tambahan</li>
              <li>• {estimateTimelineOptions.find((t) => t.key === timeline)?.label}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={`https://wa.me/6281234567890?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-ink px-4 py-4 font-display text-sm font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm"
            >
              Kirim estimasi ke WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <button
              type="button"
              onClick={copyEstimate}
              aria-label="Salin ringkasan estimasi"
              className="inline-flex items-center justify-center gap-2 bg-cream px-4 py-3 font-display text-xs font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow-sm nb-pressable-sm"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--teal)]" strokeWidth={3} aria-hidden />
                  Tersalin!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden />
                  Salin ringkasan
                </>
              )}
            </button>
          </div>

          <p className="font-mono-label text-[10px] leading-relaxed text-ink/60">
            {estimateDisclaimer}
          </p>
        </aside>
      </div>
    </Section>
  );
}
