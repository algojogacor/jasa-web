import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";
import { siteConfig } from "@/config/site";
import { DecorativeShape } from "@/components/arya/primitives";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--cream)] px-4 py-16">
      {/* Decorative shapes */}
      <DecorativeShape
        kind="star"
        color="var(--yellow)"
        rotate={12}
        className="absolute left-[8%] top-[15%] h-16 w-16 opacity-90 animate-float hidden md:block"
      />
      <DecorativeShape
        kind="ring"
        color="var(--teal)"
        rotate={-8}
        className="absolute right-[10%] bottom-[18%] h-20 w-20 opacity-80 hidden md:block"
      />
      <DecorativeShape
        kind="plus"
        color="var(--coral)"
        rotate={20}
        className="absolute left-[45%] top-[10%] h-10 w-10 opacity-80 hidden lg:block"
      />
      <DecorativeShape
        kind="blob"
        color="var(--cobalt)"
        rotate={15}
        className="absolute right-[20%] top-[20%] h-12 w-12 opacity-70 hidden md:block"
      />

      <div className="relative w-full max-w-2xl text-center">
        {/* Big 404 */}
        <div className="relative inline-block">
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-2 -z-0 h-6 bg-[var(--coral)] sm:h-8"
          />
          <h1 className="relative font-display text-[clamp(5rem,20vw,12rem)] font-black uppercase leading-none tracking-tighter text-ink">
            404
          </h1>
        </div>

        <p className="mt-4 font-mono-label text-xs font-bold uppercase tracking-[0.25em] text-ink/60">
          ◆ PAGE NOT FOUND
        </p>

        <h2 className="mt-6 font-display text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl">
          Halaman ini tidak ada.
        </h2>

        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink/75">
          Mungkin linknya berubah, atau halaman belum dibuat. Tidak masalah—ikut
          kembali ke jalur yang benar.
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-ink px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm"
          >
            <Home className="h-5 w-5" aria-hidden />
            Kembali ke beranda
          </Link>
          <a
            href={siteConfig.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-cream px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow nb-pressable-sm"
          >
            Lihat portfolio <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
        </div>

        {/* Quick links */}
        <div className="mx-auto mt-10 max-w-md nb-border-2 nb-shadow-sm bg-[var(--surface)] p-4">
          <p className="mb-3 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
            Atau loncat ke:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: "Services", href: "/#services" },
              { label: "Work", href: "/#work" },
              { label: "Process", href: "/#process" },
              { label: "FAQ", href: "/#faq" },
              { label: "Start a Project", href: "/#start-project" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70 nb-border-2 bg-cream px-2.5 py-1.5 hover:bg-[var(--yellow)] hover:text-ink transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Microcopy */}
        <p className="mt-8 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/40">
          ERROR · 404 · {siteConfig.name}
        </p>
      </div>
    </main>
  );
}
