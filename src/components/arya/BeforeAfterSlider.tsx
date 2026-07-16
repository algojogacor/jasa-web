"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * BeforeAfterSlider — interactive draggable comparison slider.
 * Shows a "before" (messy old site) vs "after" (neobrutalism redesign) preview.
 * Used inside ExistingProjectReview to demonstrate redesign value.
 * Accessible: keyboard arrow keys adjust position, role="slider".
 */
export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50); // 0-100
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    function onMove(e: PointerEvent) {
      if (!draggingRef.current) return;
      updateFromClientX(e.clientX);
    }
    function onUp() {
      draggingRef.current = false;
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [updateFromClientX]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full select-none overflow-hidden nb-border-2 nb-shadow-sm touch-none"
      onPointerDown={(e) => {
        draggingRef.current = true;
        updateFromClientX(e.clientX);
      }}
    >
      {/* AFTER (full layer, neobrutalism redesign) */}
      <AfterPreview />

      {/* BEFORE (clipped layer, messy old site) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        aria-hidden
      >
        <BeforePreview />
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute left-3 top-3 z-10">
        <span className="bg-ink px-2 py-1 font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream nb-border-2 border-cream/30">
          BEFORE
        </span>
      </div>
      <div className="pointer-events-none absolute right-3 top-3 z-10">
        <span className="bg-[var(--teal)] px-2 py-1 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink nb-border-2">
          AFTER
        </span>
      </div>

      {/* Slider handle */}
      <div
        className="absolute inset-y-0 z-20 flex w-2 cursor-ew-resize items-center justify-center bg-ink"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        role="slider"
        aria-label="Geser untuk membandingkan before dan after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <span className="grid h-12 w-12 place-items-center bg-[var(--yellow)] nb-border-4 nb-shadow-md">
          <MoveHorizontal className="h-6 w-6 text-ink" strokeWidth={2.5} aria-hidden />
        </span>
      </div>

      {/* Hint */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2">
        <span className="bg-cream/90 px-3 py-1 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/70 nb-border-2">
          ← geser untuk bandingkan →
        </span>
      </div>
    </div>
  );
}

/* "Before" — intentionally messy, low-contrast, misaligned old website */
function BeforePreview() {
  return (
    <div className="relative h-full w-full bg-[#e0e0e0] p-3">
      {/* Tiny low-contrast nav */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded-full bg-[#bbb]" />
          <div className="h-2 w-12 bg-[#999]" />
        </div>
        <div className="flex gap-1">
          <div className="h-2 w-6 bg-[#aaa]" />
          <div className="h-2 w-6 bg-[#aaa]" />
          <div className="h-2 w-6 bg-[#aaa]" />
        </div>
      </div>
      {/* Misaligned heading — off-center */}
      <div className="mb-2 ml-4 h-4 w-1/2 bg-[#888]" />
      {/* Tiny body text — hard to read */}
      <div className="mb-1 h-1.5 w-3/4 bg-[#bbb]" />
      <div className="mb-1 h-1.5 w-2/3 bg-[#bbb]" />
      <div className="mb-1 h-1.5 w-3/5 bg-[#bbb]" />
      {/* Blurry image placeholder */}
      <div className="mb-3 h-16 w-full bg-[#d0d0d0]">
        <div className="grid h-full place-items-center">
          <span className="font-mono-label text-[8px] text-[#aaa]">img_01.jpg</span>
        </div>
      </div>
      {/* Misaligned cards */}
      <div className="mb-3 grid grid-cols-3 gap-1">
        <div className="h-8 bg-[#ccc]" />
        <div className="mt-2 h-8 bg-[#ccc]" />
        <div className="-mt-1 h-8 bg-[#ccc]" />
      </div>
      {/* Bad buttons — tiny, low contrast */}
      <div className="flex gap-1">
        <div className="h-3 w-10 bg-[#777]" />
        <div className="h-3 w-8 bg-[#aaa]" />
      </div>
      {/* Misaligned floating elements to show "messy" */}
      <div className="absolute right-6 top-1/3 h-8 w-8 rotate-12 bg-[#d4a0a0] opacity-50" />
      <div className="absolute bottom-4 left-4 h-4 w-16 -rotate-3 bg-[#a0b4d4] opacity-40" />
      {/* Overlapping text artifact */}
      <div className="absolute right-4 bottom-8 h-1 w-12 bg-[#999] opacity-60" />
    </div>
  );
}

/* "After" — clean neobrutalism redesign */
function AfterPreview() {
  return (
    <div className="h-full w-full bg-[var(--cream)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center bg-[var(--cobalt)] nb-border-2 font-display text-[10px] font-black text-white">
            A
          </span>
          <div className="h-3 w-16 bg-ink" />
        </div>
        <div className="flex gap-1.5">
          <div className="h-3 w-8 bg-cream nb-border-2" />
          <div className="h-3 w-8 bg-cream nb-border-2" />
        </div>
      </div>
      <div className="mb-1 flex items-center gap-2">
        <div className="relative">
          <div className="h-6 w-32 bg-ink" />
          <div className="absolute inset-x-0 bottom-1 h-1.5 bg-[var(--yellow)]" />
        </div>
      </div>
      <div className="mb-1 h-2 w-3/4 bg-ink/20" />
      <div className="mb-3 h-2 w-2/3 bg-ink/20" />
      <div className="mb-3 grid grid-cols-3 gap-1.5">
        <div className="h-14 bg-[var(--cobalt)] nb-border-2" />
        <div className="h-14 bg-[var(--teal)] nb-border-2" />
        <div className="h-14 bg-[var(--coral)] nb-border-2" />
      </div>
      <div className="flex gap-2">
        <div className="h-5 flex-1 bg-ink nb-border-2" />
        <div className="h-5 w-12 bg-[var(--yellow)] nb-border-2" />
      </div>
    </div>
  );
}
