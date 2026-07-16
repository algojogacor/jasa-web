"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Check } from "lucide-react";
import { quizQuestions } from "@/config/site";
import { Section, SectionHeader, MonoTag, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";

type Answer = { questionId: string; recommendation: string; reason: string; accent: string };

/**
 * ProjectFitQuiz — interactive "which project fits your need?" flowchart.
 * User answers 4 questions; the tool tallies recommendations and shows
 * the most-voted category with reasoning. Honest: clearly a guide, not a verdict.
 */
export function ProjectFitQuiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [done, setDone] = useState(false);

  const question = quizQuestions[current];

  const result = useMemo(() => {
    if (answers.length < quizQuestions.length) return null;
    const tally: Record<string, number> = {};
    for (const a of answers) {
      tally[a.recommendation] = (tally[a.recommendation] || 0) + 1;
    }
    const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    const top = sorted[0];
    const reasons = answers.filter((a) => a.recommendation === top[0]).map((a) => a.reason);
    return {
      recommendation: top[0],
      count: top[1],
      total: answers.length,
      tally: sorted,
      reasons,
    };
  }, [answers]);

  function answer(opt: Answer) {
    const next = [...answers, opt];
    setAnswers(next);
    if (current + 1 < quizQuestions.length) {
      setCurrent(current + 1);
    } else {
      setDone(true);
    }
  }

  function reset() {
    setCurrent(0);
    setAnswers([]);
    setDone(false);
  }

  const progress = ((current + (done ? 1 : 0)) / quizQuestions.length) * 100;

  return (
    <Section id="quiz" className="py-16 sm:py-24 bg-[var(--cream)]">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="INTERACTIVE GUIDE"
          number="S/19"
          title={
            <>
              BELUM YAKIN <br className="hidden sm:block" />
              <span className="text-[var(--cobalt)]">BUTUH APA?</span>
            </>
          }
          description="Jawab 4 pertanyaan singkat. Sistem akan menyarankan jenis proyek yang paling cocok. Ini panduan kasar—bukan putusan final."
        />
      </div>

      <div className="mx-auto max-w-3xl bg-[var(--surface)] nb-border-4 nb-shadow-lg p-6 sm:p-8">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
              {done ? "Selesai" : `Pertanyaan ${current + 1} / ${quizQuestions.length}`}
            </span>
            <span className="font-mono-label text-[10px] font-bold tabular-nums text-ink/60">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 w-full bg-cream nb-border-2 overflow-hidden">
            <div
              className="h-full bg-[var(--cobalt)] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {!done ? (
          <div key={question.id} className="animate-slide-in">
            <h3 className="mb-5 font-display text-xl font-black uppercase leading-tight tracking-tight sm:text-2xl">
              {question.question}
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {question.options.map((opt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => answer({ questionId: question.id, recommendation: opt.recommendation, reason: opt.reason, accent: opt.accent })}
                  className="group flex items-start gap-3 p-4 text-left bg-cream nb-border-2 nb-shadow-sm nb-pressable-sm"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 grid h-7 w-7 shrink-0 place-items-center nb-border-2 transition-colors",
                      `bg-[var(--${opt.accent})]`
                    )}
                  >
                    <span className="font-mono-label text-xs font-bold text-ink">{String.fromCharCode(65 + i)}</span>
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-sm font-bold uppercase tracking-wide text-ink">
                      {opt.label}
                    </span>
                    <span className="mt-1 block font-mono-label text-[10px] font-semibold uppercase tracking-wider text-ink/50">
                      → {opt.recommendation}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : result ? (
          <ResultView result={result} onReset={reset} />
        ) : null}

        {answers.length > 0 && !done && (
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink/60 hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Mulai ulang
          </button>
        )}
      </div>
    </Section>
  );
}

function ResultView({
  result,
  onReset,
}: {
  result: {
    recommendation: string;
    count: number;
    total: number;
    tally: [string, number][];
    reasons: string[];
  };
  onReset: () => void;
}) {
  const accentForRec: Record<string, string> = {
    Website: "var(--cobalt)",
    "Bot / Automation": "var(--teal)",
    "Custom System": "var(--yellow)",
    "AI Integration": "var(--coral)",
  };
  const color = accentForRec[result.recommendation] || "var(--cobalt)";

  return (
    <div className="animate-slide-in">
      <div className="mb-4 flex items-center gap-2">
        <DecorativeShape kind="star" color={color} rotate={12} className="h-7 w-7" />
        <span className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/60">
          Saranan untukmu
        </span>
      </div>

      <h3 className="font-display text-3xl font-black uppercase leading-none tracking-tight sm:text-4xl" style={{ color }}>
        {result.recommendation}
      </h3>
      <p className="mt-2 font-mono-label text-sm font-semibold text-ink/70">
        Cocok berdasarkan {result.count} dari {result.total} jawabanmu.
      </p>

      {/* Tally bars */}
      <div className="mt-5 space-y-2">
        {result.tally.map(([rec, count]) => {
          const pct = (count / result.total) * 100;
          const c = accentForRec[rec] || "var(--cobalt)";
          return (
            <div key={rec} className="flex items-center gap-3">
              <span className="w-32 shrink-0 font-mono-label text-[11px] font-bold uppercase tracking-wider text-ink/70">
                {rec}
              </span>
              <div className="h-5 flex-1 bg-cream nb-border-2 overflow-hidden">
                <div className="h-full transition-all duration-500" style={{ width: `${pct}%`, background: c }} />
              </div>
              <span className="w-8 shrink-0 text-right font-mono-label text-xs font-bold tabular-nums text-ink">
                {count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Reasons */}
      <div className="mt-5 nb-border-2 bg-cream p-4">
        <p className="mb-2 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
          Kenapa cocok?
        </p>
        <ul className="space-y-1.5">
          {result.reasons.map((r, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink/80">
              <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color }} strokeWidth={3} aria-hidden />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href="#start-project"
          className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-display text-sm font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm"
        >
          Bahas proyek ini <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
        <a
          href="#estimator"
          className="inline-flex items-center gap-2 bg-cream px-5 py-3 font-display text-sm font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow nb-pressable-sm"
        >
          Lihat estimasi biaya
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink/60 hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Ulangi kuis
        </button>
      </div>

      <p className="mt-4 font-mono-label text-[10px] leading-relaxed text-ink/50">
        Catatan: Hasil kuis adalah panduan kasar. Solusi final ditentukan setelah brief dan pemeriksaan kebutuhan.
      </p>
    </div>
  );
}
