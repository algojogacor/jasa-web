"use client";

import { useEffect, useState, useCallback } from "react";
import { navLinks, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type Shortcut = {
  keys: string[];
  label: string;
  action: () => void;
};

const sectionMap: Record<string, string> = {
  s: "#services",
  w: "#work",
  p: "#process",
  a: "#about",
  f: "#faq",
  e: "#start-project",
  t: "#top",
  b: "#build",
  k: "#packages",
  c: "#categories",
  r: "#responsibilities",
  m: "#estimator",
  q: "#quiz",
};

/**
 * KeyboardShortcuts — press ? to toggle a shortcuts overlay.
 * Implements: g then [section key] to jump to sections, ? to toggle help,
 * Escape to close overlay. Accessible (role="dialog", focus trap-lite).
 */
export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false);
  const [lastKey, setLastKey] = useState<string | null>(null);
  const [lastKeyTime, setLastKeyTime] = useState(0);

  const jumpTo = useCallback((href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isTyping =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable;

      // Toggle help with ?
      if (e.key === "?" && !isTyping) {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }

      // Escape closes overlay
      if (e.key === "Escape" && open) {
        setOpen(false);
        return;
      }

      if (isTyping || open) return;

      const key = e.key.toLowerCase();

      // "g" prefix for section navigation
      if (key === "g") {
        setLastKey("g");
        setLastKeyTime(Date.now());
        return;
      }

      // If last key was "g" within 1s, navigate
      if (lastKey === "g" && Date.now() - lastKeyTime < 1000) {
        const href = sectionMap[key];
        if (href) {
          e.preventDefault();
          jumpTo(href);
          setLastKey(null);
        }
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lastKey, lastKeyTime, jumpTo]);

  // Lock scroll when open
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  const shortcuts: { keys: string[]; label: string }[] = [
    { keys: ["g", "s"], label: "Services" },
    { keys: ["g", "w"], label: "Work" },
    { keys: ["g", "b"], label: "Build index" },
    { keys: ["g", "c"], label: "Categories" },
    { keys: ["g", "k"], label: "Packages" },
    { keys: ["g", "p"], label: "Process" },
    { keys: ["g", "r"], label: "Responsibilities" },
    { keys: ["g", "m"], label: "Estimator" },
    { keys: ["g", "q"], label: "Quiz" },
    { keys: ["g", "a"], label: "About" },
    { keys: ["g", "f"], label: "FAQ" },
    { keys: ["g", "e"], label: "Project form" },
    { keys: ["g", "t"], label: "Back to top" },
    { keys: ["?"], label: "Toggle this help" },
    { keys: ["Esc"], label: "Close overlay / menu" },
  ];

  return (
    <>
      {/* Trigger button — always visible, bottom-left */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Tampilkan pintasan keyboard"
        className="fixed bottom-5 left-5 z-[55] grid h-12 w-12 place-items-center bg-cream text-ink nb-border-2 nb-shadow nb-pressable-sm"
      >
        <span className="font-display text-lg font-black">?</span>
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pintasan keyboard"
        >
          <div
            className="absolute inset-0 bg-ink/60"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative w-full max-w-lg bg-[var(--surface)] nb-border-4 nb-shadow-lg p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between gap-3 border-b-[3px] border-ink pb-4" style={{ borderBottom: "3px solid var(--ink)" }}>
              <div>
                <h2 className="font-display text-xl font-black uppercase tracking-tight sm:text-2xl">
                  Pintasan
                </h2>
                <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
                  Keyboard shortcuts
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center bg-cream text-ink nb-border-2 nb-shadow-sm nb-pressable-sm"
                aria-label="Tutup"
              >
                <span className="font-display text-lg font-black">×</span>
              </button>
            </div>

            <ul className="grid max-h-[60vh] grid-cols-1 gap-1.5 overflow-y-auto sm:grid-cols-2">
              {shortcuts.map((sc) => (
                <li
                  key={sc.label}
                  className="flex items-center justify-between gap-3 p-2 hover:bg-cream/50"
                >
                  <span className="text-sm font-semibold text-ink">{sc.label}</span>
                  <span className="flex shrink-0 gap-1">
                    {sc.keys.map((k, i) => (
                      <kbd
                        key={i}
                        className="grid h-7 min-w-7 place-items-center bg-cream px-1.5 font-mono-label text-xs font-bold text-ink nb-border-2 nb-shadow-sm"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t-2 border-ink/15 pt-4" style={{ borderTop: "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}>
              <p className="font-mono-label text-[10px] leading-relaxed text-ink/60">
                Tekan <kbd className="bg-cream nb-border-2 px-1 font-bold">g</kbd> lalu huruf bagian untuk loncat cepat. Bekerja saat tidak sedang mengetik di form.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
