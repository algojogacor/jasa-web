import { postLaunchSupport, postLaunchNote } from "@/config/site";
import { Section, SectionHeader, DecorativeShape } from "./primitives";
import {
  Shield,
  Rocket,
  BookOpen,
  FileText,
  Wrench,
  Puzzle,
  Activity,
  Info,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * PostLaunchSupport — what happens AFTER a project ships. 7 support items
 * in a 2-column checklist grid, each with a custom lucide icon in an accent
 * square. Ends with the postLaunchNote in a yellow callout.
 *
 * Strictly NO promises of unlimited support / revisions / permanent free
 * maintenance — the note makes clear everything follows per-project agreement.
 */
type IconType = LucideIcon;

const supportItems: { icon: IconType; accent: string }[] = [
  { icon: Shield, accent: "var(--cobalt)" }, // Bug-fix warranty
  { icon: Rocket, accent: "var(--yellow)" }, // Deployment assistance
  { icon: BookOpen, accent: "var(--teal)" }, // Basic content guidance
  { icon: FileText, accent: "var(--coral)" }, // Technical documentation
  { icon: Wrench, accent: "var(--cobalt)" }, // Optional maintenance
  { icon: Puzzle, accent: "var(--yellow)" }, // Optional feature development
  { icon: Activity, accent: "var(--teal)" }, // System monitoring depending on package
];

export function PostLaunchSupport() {
  return (
    <Section id="support" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
        <SectionHeader
          eyebrow="SUPPORT"
          number="S/11"
          title={
            <>
              LAUNCHED DOESN&apos;T MEAN{" "}
              <span className="text-[var(--teal)]">ABANDONED.</span>
            </>
          }
          description="Setelah proyek diluncurkan, ada dukungan lanjutan. Cakupan dan durasi mengikuti paket serta kesepakatan setiap proyek."
        />
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {postLaunchSupport.map((item, i) => (
          <li key={item}>
            <SupportRow
              index={i}
              label={item}
              icon={supportItems[i % supportItems.length].icon}
              accent={supportItems[i % supportItems.length].accent}
            />
          </li>
        ))}
      </ul>

      {/* Note callout */}
      <div
        className="mt-8 nb-border-2 nb-shadow-sm p-5 sm:mt-10 sm:p-6"
        style={{ backgroundColor: "var(--yellow)" }}
      >
        <div className="flex items-start gap-3">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-ink"
            aria-hidden
            strokeWidth={2.5}
          />
          <p className="text-sm font-medium leading-relaxed text-ink sm:text-base">
            {postLaunchNote}
          </p>
        </div>
      </div>
    </Section>
  );
}

function SupportRow({
  index,
  label,
  icon: Icon,
  accent,
}: {
  index: number;
  label: string;
  icon: IconType;
  accent: string;
}) {
  const num = String(index + 1).padStart(2, "0");
  const isCobalt = accent === "var(--cobalt)";
  return (
    <article className="flex h-full items-center gap-4 bg-[var(--surface)] nb-border-2 nb-shadow-sm p-4 sm:p-5">
      <span
        className="grid h-12 w-12 shrink-0 place-items-center nb-border-2"
        style={{
          backgroundColor: accent,
          color: isCobalt ? "#fffdf6" : "var(--ink)",
        }}
        aria-hidden
      >
        <Icon className="h-5 w-5" strokeWidth={2.5} />
      </span>
      <div className="flex flex-1 flex-col gap-0.5">
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/45">
          ITEM {num}
        </span>
        <span className="font-display text-base font-bold uppercase leading-tight tracking-tight text-ink sm:text-lg">
          {label}
        </span>
      </div>
      {/* Tiny decorative shape in the corner, only on sm+ to keep mobile clean */}
      <DecorativeShape
        kind="ring"
        color={accent}
        rotate={0}
        className="hidden h-5 w-5 shrink-0 opacity-70 sm:block"
      />
    </article>
  );
}

export default PostLaunchSupport;
