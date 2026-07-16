import { DecorativeShape } from "@/components/arya/primitives";

/**
 * loading.tsx — neobrutalism-styled route-level loading state.
 * Shown by Next.js Suspense while the route segment loads.
 */
export default function Loading() {
  return (
    <div className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-[var(--cream)] px-4 py-16">
      {/* Decorative shapes */}
      <DecorativeShape
        kind="star"
        color="var(--yellow)"
        rotate={12}
        className="absolute left-[10%] top-[20%] h-12 w-12 opacity-80 animate-float"
      />
      <DecorativeShape
        kind="ring"
        color="var(--teal)"
        rotate={-8}
        className="absolute right-[12%] bottom-[20%] h-16 w-16 opacity-70 animate-float"
      />
      <DecorativeShape
        kind="plus"
        color="var(--coral)"
        rotate={20}
        className="absolute right-[40%] top-[15%] h-8 w-8 opacity-80 animate-float"
      />

      <div className="relative flex flex-col items-center gap-6 text-center">
        {/* Animated ARYA monogram */}
        <div className="relative">
          <span
            aria-hidden
            className="grid h-20 w-20 place-items-center bg-[var(--cobalt)] text-white nb-border-4 nb-shadow-lg font-display text-5xl font-black animate-float"
          >
            A
          </span>
          <span
            aria-hidden
            className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center bg-[var(--yellow)] text-ink nb-border-2 nb-shadow-sm font-mono-label text-xs font-bold"
          >
            ⟳
          </span>
        </div>

        {/* Loading text */}
        <div className="flex flex-col items-center gap-2">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight text-ink sm:text-3xl">
            MEMUAT...
          </h2>
          <p className="font-mono-label text-xs font-bold uppercase tracking-[0.18em] text-ink/60">
            ARYA · WEB DEVELOPER / DIGITAL BUILDER
          </p>
        </div>

        {/* Animated dots */}
        <div className="flex gap-2" aria-hidden>
          <span className="h-3 w-3 animate-bounce rounded-full bg-[var(--cobalt)] nb-border-2" style={{ animationDelay: "0ms" }} />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[var(--yellow)] nb-border-2" style={{ animationDelay: "150ms" }} />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[var(--teal)] nb-border-2" style={{ animationDelay: "300ms" }} />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[var(--coral)] nb-border-2" style={{ animationDelay: "450ms" }} />
        </div>

        {/* Skeleton lines */}
        <div className="mt-2 w-full max-w-xs space-y-2" aria-hidden>
          <div className="h-3 w-2/3 bg-ink/15 nb-border-2" />
          <div className="h-3 w-full bg-ink/10 nb-border-2" />
          <div className="h-3 w-5/6 bg-ink/10 nb-border-2" />
        </div>
      </div>
    </div>
  );
}
