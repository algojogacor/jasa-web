"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  // Sticky shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy active section
  useEffect(() => {
    const ids = navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock background scroll when drawer open
  useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-shadow",
          scrolled ? "nb-shadow bg-cream" : "bg-cream"
        )}
        style={{ borderBottom: "3px solid var(--ink)" }}
      >
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8"
        >
          {/* Logo */}
          <a
            href="#top"
            className="group flex items-center gap-3"
            aria-label={`${siteConfig.name} — kembali ke atas`}
          >
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center bg-[var(--cobalt)] text-white nb-border-2 nb-shadow-sm nb-pressable-sm font-display text-2xl font-black leading-none"
            >
              A
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-xl font-black tracking-tight">ARYA</span>
              <span className="font-mono-label text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/70">
                {siteConfig.roleLabel}
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                data-active={activeId === link.id}
                className="nb-underline font-display text-sm font-bold uppercase tracking-wide text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-underline inline-flex items-center gap-1 font-display text-sm font-bold uppercase tracking-wide text-ink"
            >
              Portfolio <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <ThemeToggle />
            <a
              href="#start-project"
              className="inline-flex items-center gap-1 bg-ink px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm"
            >
              Start a Project <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          {/* Mobile right side: theme toggle + menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 items-center gap-2 bg-ink px-3 py-2 font-display text-sm font-bold uppercase text-cream nb-border-2 nb-shadow-sm nb-pressable-sm lg:hidden"
            aria-label="Buka menu navigasi"
            aria-expanded={open}
            aria-controls="mobile-drawer"
          >
            <Menu className="h-5 w-5" aria-hidden />
            <span>Menu</span>
          </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        {/* Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-ink/50 transition-opacity duration-200",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        {/* Panel */}
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className={cn(
            "absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-cream nb-border-l-4 nb-shadow-lg transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full"
          )}
          style={{ borderLeft: "4px solid var(--ink)" }}
        >
          <div
            className="flex items-center justify-between border-b-[3px] border-ink px-4 py-4"
            style={{ borderBottom: "3px solid var(--ink)" }}
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden
                className="grid h-9 w-9 place-items-center bg-[var(--coral)] text-ink nb-border-2 font-display text-xl font-black"
              >
                A
              </span>
              <span className="font-display text-lg font-black">ARYA</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center bg-cream text-ink nb-border-2 nb-shadow-sm nb-pressable-sm"
              aria-label="Tutup menu navigasi"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4" aria-label="Navigasi mobile">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b-2 border-ink/15 py-4 font-display text-2xl font-bold uppercase text-ink"
              >
                {link.label}
                <span className="font-mono-label text-xs text-ink/50">↗</span>
              </a>
            ))}
            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-between bg-[var(--yellow)] px-4 py-4 nb-border-2 nb-shadow-sm nb-pressable-sm"
            >
              <span className="font-display text-2xl font-bold uppercase">Portfolio</span>
              <ArrowUpRight className="h-6 w-6" aria-hidden />
            </a>
            <a
              href="#start-project"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 bg-ink px-4 py-4 font-display text-xl font-bold uppercase text-cream nb-border-2 nb-shadow nb-pressable-sm"
            >
              Start a Project <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
          </nav>

          <div className="border-t-[3px] border-ink p-4" style={{ borderTop: "3px solid var(--ink)" }}>
            <p className="font-mono-label text-xs uppercase tracking-wider text-ink/60">
              {siteConfig.availabilityStatus}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
