"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ScrollProgress — sticky top scroll-progress bar + back-to-top button.
 * Neobrutalism styled. Respects prefers-reduced-motion (CSS handles animation).
 */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top progress bar */}
      <div
        aria-hidden
        className="fixed left-0 top-0 z-[55] h-1.5 w-full bg-cream/0"
      >
        <div
          className="h-full bg-[var(--cobalt)] transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%`, borderBottom: "2px solid var(--ink)" }}
        />
      </div>

      {/* Back to top button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Kembali ke atas"
        className={cn(
          "fixed bottom-5 right-5 z-[55] grid h-12 w-12 place-items-center bg-ink text-cream nb-border-2 nb-shadow nb-pressable-sm transition-all duration-200",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <ArrowUp className="h-5 w-5" aria-hidden />
      </button>
    </>
  );
}
