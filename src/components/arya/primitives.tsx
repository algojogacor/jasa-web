import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { CopySectionLink } from "./CopySectionLink";

/** Wrapper so CopySectionLink renders inside the server-component SectionHeader. */
function CopySectionLinkWrapper({ id }: { id: string }) {
  return <CopySectionLink id={id} />;
}

/* ---------------- DecorativeShape ---------------- */
type ShapeKind = "circle" | "square" | "triangle" | "star" | "blob" | "cross" | "dot-grid" | "ring" | "plus";

export function DecorativeShape({
  kind,
  className,
  color = "var(--yellow)",
  rotate = 0,
  ariaHidden = true,
}: {
  kind: ShapeKind;
  className?: string;
  color?: string;
  rotate?: number;
  ariaHidden?: boolean;
}) {
  const common = cn("pointer-events-none select-none", className);
  const style = { transform: `rotate(${rotate}deg)`, color } as React.CSSProperties;

  if (kind === "circle") {
    return (
      <svg
        aria-hidden={ariaHidden}
        className={common}
        style={style}
        viewBox="0 0 40 40"
        fill="none"
      >
        <circle cx="20" cy="20" r="17" fill={color} stroke="var(--ink)" strokeWidth="3" />
      </svg>
    );
  }
  if (kind === "ring") {
    return (
      <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" fill="none" stroke="var(--ink)" strokeWidth="3" />
        <circle cx="20" cy="20" r="9" fill={color} stroke="var(--ink)" strokeWidth="3" />
      </svg>
    );
  }
  if (kind === "square") {
    return (
      <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 40 40" fill="none">
        <rect x="5" y="5" width="30" height="30" rx="6" fill={color} stroke="var(--ink)" strokeWidth="3" />
      </svg>
    );
  }
  if (kind === "triangle") {
    return (
      <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 44 44" fill="none">
        <path d="M22 5 L40 38 L4 38 Z" fill={color} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "star") {
    return (
      <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 44 44" fill="none">
        <path
          d="M22 4 L27 16 L40 17 L30 26 L33 39 L22 32 L11 39 L14 26 L4 17 L17 16 Z"
          fill={color}
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "blob") {
    return (
      <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 44 44" fill="none">
        <path
          d="M10 18 C10 8 20 4 28 8 C38 12 40 22 36 30 C32 38 20 40 12 34 C6 30 10 22 10 18 Z"
          fill={color}
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "cross") {
    return (
      <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 40 40" fill="none">
        <path d="M8 8 L32 32 M32 8 L8 32" stroke={color} strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "plus") {
    return (
      <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 40 40" fill="none">
        <path d="M20 6 V34 M6 20 H34" stroke={color} strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }
  // dot-grid
  return (
    <svg aria-hidden={ariaHidden} className={common} style={style} viewBox="0 0 40 40" fill="none">
      {[8, 20, 32].map((y) =>
        [8, 20, 32].map((x) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill={color} />
        ))
      )}
    </svg>
  );
}

/* ---------------- SectionHeader ---------------- */
export function SectionHeader({
  eyebrow,
  title,
  description,
  number,
  align = "left",
  className,
  sectionId,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  number?: string;
  align?: "left" | "center";
  className?: string;
  /** When provided, renders a copy-link button next to the eyebrow for sharing this section. */
  sectionId?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {(eyebrow || number) && (
        <div className="flex items-center gap-3">
          {number && (
            <span className="font-mono-label text-sm font-bold bg-ink text-cream px-2 py-1 nb-border-2">
              {number}
            </span>
          )}
          {eyebrow && (
            <span className="font-mono-label text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {eyebrow}
            </span>
          )}
          {sectionId && (
            <CopySectionLinkWrapper id={sectionId} />
          )}
        </div>
      )}
      <h2 className="font-display font-extrabold uppercase leading-[0.95] tracking-tight text-[clamp(1.9rem,5vw,3.5rem)]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-foreground/80">
          {description}
        </p>
      )}
    </div>
  );
}

/* ---------------- NeobrutalButton ---------------- */
type ButtonVariant = "solid" | "outline" | "accent";
type ButtonColor = "ink" | "cobalt" | "yellow" | "teal" | "coral" | "cream";

const colorMap: Record<ButtonColor, { bg: string; text: string }> = {
  ink: { bg: "bg-ink", text: "text-cream" },
  cobalt: { bg: "bg-[var(--cobalt)]", text: "text-white" },
  yellow: { bg: "bg-[var(--yellow)]", text: "text-ink" },
  teal: { bg: "bg-[var(--teal)]", text: "text-ink" },
  coral: { bg: "bg-[var(--coral)]", text: "text-ink" },
  cream: { bg: "bg-cream", text: "text-ink" },
};

export function NeobrutalButton({
  children,
  href,
  onClick,
  variant = "solid",
  color = "ink",
  className,
  external,
  type = "button",
  ariaLabel,
  size = "md",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  color?: ButtonColor;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
  size?: "sm" | "md" | "lg";
}) {
  const { bg, text } = colorMap[color];
  const base = cn(
    "inline-flex items-center justify-center gap-2 font-display font-bold uppercase tracking-wide nb-border-2 nb-shadow nb-pressable-sm focus-visible:outline-3 focus-visible:outline-[var(--cobalt)]",
    size === "sm" && "text-xs px-3 py-2",
    size === "md" && "text-sm px-5 py-3",
    size === "lg" && "text-base px-6 py-4 sm:text-lg"
  );

  const surface =
    variant === "outline"
      ? cn("bg-cream text-ink")
      : cn(bg, text);

  const content = <>{children}</>;

  if (href) {
    const externalProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={cn(base, surface, className)}
        {...externalProps}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(base, surface, className)}
    >
      {content}
    </button>
  );
}

/* ---------------- Tag / Pill (neobrutalism style, not generic) ---------------- */
export function MonoTag({
  children,
  className,
  color = "cream",
}: {
  children: ReactNode;
  className?: string;
  color?: "cream" | "yellow" | "teal" | "cobalt" | "coral" | "ink";
}) {
  const map: Record<string, string> = {
    cream: "bg-cream text-ink",
    yellow: "bg-[var(--yellow)] text-ink",
    teal: "bg-[var(--teal)] text-ink",
    cobalt: "bg-[var(--cobalt)] text-white",
    coral: "bg-[var(--coral)] text-ink",
    ink: "bg-ink text-cream",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono-label text-[10px] sm:text-xs font-semibold uppercase tracking-wider nb-border-2 px-2.5 py-1",
        map[color],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ---------------- Section wrapper ---------------- */
export function Section({
  id,
  children,
  className,
  containerClassName,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24", className)}>
      <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

/* ---------------- Divider label ---------------- */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-px flex-1 bg-ink/30" />
      <span className="font-mono-label text-xs font-bold uppercase tracking-[0.25em] text-ink/70">
        {children}
      </span>
      <span className="h-px flex-1 bg-ink/30" />
    </div>
  );
}
