import { transparencyPoints } from "@/config/site";
import { Section, SectionHeader, DecorativeShape } from "./primitives";
import { cn } from "@/lib/utils";
import { MessageCircle, Sparkles, Info } from "lucide-react";
import type { ReactNode } from "react";

/**
 * TransparencySection — compact, friendly explanation of how WhatsApp, AI,
 * and third-party services actually work in projects. NOT legal contract
 * tone — plain Indonesian, grouped into two visual cards:
 *
 *   A. WHATSAPP & INTEGRATION (cobalt header) — points 0,1,2,6
 *   B. AI & THIRD-PARTY        (yellow header) — points 3,4,5,7
 *
 * Each card has a colored header bar with a small icon square, and a list
 * of points separated by 2px ink dividers. The intro line sets a friendly
 * tone before the grid.
 */
export function TransparencySection() {
  // Split the 8 points into two thematic groups (indices into transparencyPoints).
  const groupA = [0, 1, 2, 6]; // WhatsApp + integration access
  const groupB = [3, 4, 5, 7]; // AI + third-party costs/limits

  return (
    <Section id="transparency" className="py-16 sm:py-24">
      <div className="mb-8 sm:mb-10">
        <SectionHeader
          eyebrow="TRANSPARENCY"
          number="S/10"
          title={
            <>
              SEJUJURNYA, BEGINI{" "}
              <span className="text-[var(--cobalt)]">CARA KERJANYA.</span>
            </>
          }
          description="Bukan dokumen kontrak. Cuma hal-hal yang baik kamu tahu sebelum kita mulai, supaya tidak ada kejutan di tengah jalan."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <TransparencyCard
          label="WHATSAPP & INTEGRATION"
          accent="cobalt"
          icon={<MessageCircle className="h-4 w-4" aria-hidden strokeWidth={2.5} />}
          indices={groupA}
        />
        <TransparencyCard
          label="AI & THIRD-PARTY"
          accent="yellow"
          icon={<Sparkles className="h-4 w-4" aria-hidden strokeWidth={2.5} />}
          indices={groupB}
        />
      </div>

      {/* Friendly footer note */}
      <div className="mt-8 flex items-start gap-3 sm:mt-10">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--cobalt)]"
          aria-hidden
          strokeWidth={2.5}
        />
        <p className="max-w-2xl text-sm leading-relaxed text-ink/70 sm:text-base">
          Intinya: setiap pilihan teknis ada trade-off-nya. Saya jelaskan
          semuanya di tahap Discuss, biar kamu bisa memutuskan dengan jelas.
        </p>
      </div>
    </Section>
  );
}

type Accent = "cobalt" | "yellow";

function TransparencyCard({
  label,
  accent,
  icon,
  indices,
}: {
  label: string;
  accent: Accent;
  icon: ReactNode;
  indices: number[];
}) {
  const accentVar = accent === "cobalt" ? "var(--cobalt)" : "var(--yellow)";
  const labelTextClass =
    accent === "cobalt" ? "text-cream" : "text-ink";

  return (
    <article className="relative overflow-hidden bg-[var(--surface)] nb-border-2 nb-shadow">
      <DecorativeShape
        kind="dot-grid"
        color={accentVar}
        rotate={0}
        className="absolute right-3 top-3 h-8 w-8 opacity-40"
      />

      {/* Header bar */}
      <div
        className="flex items-center gap-2.5 border-b-2 border-ink px-4 py-3 sm:px-5 sm:py-4"
        style={{ backgroundColor: accentVar }}
      >
        <span className="grid h-7 w-7 shrink-0 place-items-center bg-cream nb-border-2 text-ink">
          {icon}
        </span>
        <span
          className={cn(
            "font-mono-label text-xs font-bold uppercase tracking-[0.18em]",
            labelTextClass
          )}
        >
          {label}
        </span>
      </div>

      {/* Points list */}
      <ul className="flex flex-col">
        {indices.map((idx, n) => (
          <li
            key={idx}
            className="flex items-start gap-3 border-b-2 border-ink/15 px-4 py-4 last:border-b-0 sm:px-5 sm:py-5"
          >
            <span className="mt-0.5 font-mono-label text-xs font-bold text-ink/45 shrink-0">
              {String(n + 1).padStart(2, "0")}
            </span>
            <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
              {transparencyPoints[idx]}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default TransparencySection;
