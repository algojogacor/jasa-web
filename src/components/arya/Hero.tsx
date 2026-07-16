import { ArrowUpRight } from "lucide-react";
import { hero, siteConfig } from "@/config/site";
import { DecorativeShape, MonoTag } from "./primitives";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Decorative background shapes */}
      <DecorativeShape
        kind="star"
        color="var(--yellow)"
        rotate={12}
        className="absolute left-[6%] top-[14%] h-12 w-12 opacity-90 animate-float hidden md:block"
      />
      <DecorativeShape
        kind="ring"
        color="var(--teal)"
        rotate={-8}
        className="absolute right-[8%] bottom-[12%] h-16 w-16 opacity-80 hidden md:block"
      />
      <DecorativeShape
        kind="plus"
        color="var(--coral)"
        rotate={20}
        className="absolute left-[42%] top-[8%] h-8 w-8 opacity-80 hidden lg:block"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24 lg:px-8">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-ink px-3 py-2 font-mono-label text-xs font-bold uppercase tracking-wider text-cream nb-border-2 nb-shadow-sm">
              <span
                aria-hidden
                className="relative inline-flex h-2.5 w-2.5"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--teal)] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--teal)]" />
              </span>
              {siteConfig.availabilityStatus}
            </span>
            <span className="font-mono-label text-xs font-bold uppercase tracking-[0.18em] text-ink">
              {hero.intro}
            </span>
          </div>

          <h1 className="font-display font-black uppercase leading-[0.92] tracking-tight text-[clamp(2.4rem,8vw,5.5rem)]">
            {hero.headlineLines.map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? (
                  <span className="relative inline-block">
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-[var(--yellow)] sm:h-4"
                    />
                    <span className="relative">{line}</span>
                  </span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
            {hero.paragraph}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 bg-ink px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm sm:text-lg"
            >
              {hero.primaryCta.label} <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={hero.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-cream px-6 py-4 font-display text-base font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow nb-pressable-sm sm:text-lg"
            >
              {hero.secondaryCta.label} <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {hero.techLabels.map((label) => (
              <MonoTag key={label} color="cream">
                {label}
              </MonoTag>
            ))}
          </div>

          {/* Mini trust row — honest, no fake numbers */}
          <div className="mt-2 grid grid-cols-3 gap-0 nb-border-2 nb-shadow-sm bg-[var(--surface)]">
            <div className="border-r-2 border-ink p-3 sm:p-4" style={{ borderRight: "2px solid var(--ink)" }}>
              <p className="font-display text-2xl font-black leading-none sm:text-3xl">1:1</p>
              <p className="mt-1 font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/60 sm:text-[10px]">
                Direct dev
              </p>
            </div>
            <div className="border-r-2 border-ink p-3 sm:p-4" style={{ borderRight: "2px solid var(--ink)" }}>
              <p className="font-display text-2xl font-black leading-none sm:text-3xl">5</p>
              <p className="mt-1 font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/60 sm:text-[10px]">
                Service areas
              </p>
            </div>
            <div className="p-3 sm:p-4">
              <p className="font-display text-2xl font-black leading-none sm:text-3xl">∞</p>
              <p className="mt-1 font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/60 sm:text-[10px]">
                Scope clarity
              </p>
            </div>
          </div>
        </div>

        {/* Right column: illustration */}
        <div className="relative">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Original neobrutalism tech illustration ---------------- */
function HeroIllustration() {
  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-lg"
      role="img"
      aria-label="Ilustrasi teknis neobrutalism: website, kode, chatbot, automasi, koneksi API, dan AI"
    >
      {/* Main canvas card */}
      <div className="relative bg-[var(--surface)] nb-border-4 nb-shadow-lg p-4 sm:p-6">
        {/* Browser window */}
        <div className="bg-cream nb-border-2 nb-shadow-sm">
          <div
            className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-2"
            style={{ borderBottom: "2px solid var(--ink)" }}
          >
            <span className="h-3 w-3 rounded-full bg-[var(--coral)] nb-border-2 border-ink/0" style={{ border: "2px solid var(--ink)" }} />
            <span className="h-3 w-3 rounded-full bg-[var(--yellow)]" style={{ border: "2px solid var(--ink)" }} />
            <span className="h-3 w-3 rounded-full bg-[var(--teal)]" style={{ border: "2px solid var(--ink)" }} />
            <span className="ml-2 font-mono-label text-[10px] font-semibold text-ink/60">
              arya.aryariap.my.id
            </span>
          </div>
          <div className="space-y-2 p-3">
            <div className="flex items-center gap-1.5">
              <div className="h-5 w-2/3 bg-ink" />
              <span className="ml-auto h-5 w-10 bg-[var(--yellow)] nb-border-2" />
            </div>
            <div className="h-3 w-full bg-ink/20" />
            <div className="h-3 w-5/6 bg-ink/20" />
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="h-8 bg-[var(--cobalt)] nb-border-2" />
              <div className="h-8 bg-[var(--teal)] nb-border-2" />
              <div className="h-8 bg-[var(--coral)] nb-border-2" />
            </div>
            <div className="flex gap-2 pt-1">
              <div className="h-7 flex-1 bg-ink nb-border-2" />
              <div className="h-7 w-16 bg-cream nb-border-2" />
            </div>
          </div>
        </div>

        {/* Code editor strip */}
        <div className="mt-3 bg-ink p-3 nb-border-2 nb-shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <span className="font-mono-label text-[10px] font-bold text-[var(--yellow)]">~/arya/build.ts</span>
            <span className="ml-auto font-mono-label text-[10px] text-cream/50">● live</span>
          </div>
          <pre className="font-mono-label text-[10px] leading-relaxed text-cream sm:text-xs">
            <span className="text-[var(--teal)]">const</span>{" "}
            <span className="text-[var(--yellow)]">arya</span> = {"{"}
            {"\n"}  web: <span className="text-[var(--coral)]">&quot;shipped&quot;</span>,
            {"\n"}  bots: <span className="text-[var(--coral)]">&quot;running&quot;</span>,
            {"\n"}  ai: <span className="text-[var(--coral)]">&quot;assisted&quot;</span>,
            {"\n"}  automation: <span className="text-[var(--teal)]">true</span>,
            {"\n"}
            {"}"};
          </pre>
        </div>

        {/* Chat + bot row */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          {/* Chat bubble */}
          <div className="bg-[var(--teal)] p-3 nb-border-2 nb-shadow-sm">
            <div className="mb-1 font-mono-label text-[9px] font-bold uppercase text-ink/70">Chat</div>
            <div className="space-y-1.5">
              <div className="ml-auto w-fit max-w-[80%] bg-cream px-2 py-1 font-mono-label text-[10px] nb-border-2">
                Halo, ada yang bisa dibantu?
              </div>
              <div className="w-fit max-w-[80%] bg-ink px-2 py-1 font-mono-label text-[10px] text-cream nb-border-2">
                Bisanya buatkan bot WA?
              </div>
              <div className="ml-auto w-fit max-w-[80%] bg-cream px-2 py-1 font-mono-label text-[10px] nb-border-2">
                Bisa. Auto-reply + ticketing.
              </div>
            </div>
          </div>
          {/* Bot icon block */}
          <div className="bg-[var(--yellow)] p-3 nb-border-2 nb-shadow-sm">
            <div className="mb-1 font-mono-label text-[9px] font-bold uppercase text-ink/70">Bot</div>
            <div className="flex items-center justify-center py-1">
              <svg viewBox="0 0 60 60" className="h-16 w-16" aria-hidden>
                <rect x="12" y="16" width="36" height="28" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
                <circle cx="22" cy="29" r="3.5" fill="var(--ink)" />
                <circle cx="38" cy="29" r="3.5" fill="var(--ink)" />
                <path d="M22 38 Q30 43 38 38" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
                <rect x="24" y="8" width="12" height="8" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
                <path d="M30 8 V4" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="30" cy="3" r="2.5" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
                <path d="M8 26 H4 M56 26 H52" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="text-center font-mono-label text-[9px] font-bold uppercase text-ink/70">
              ONLINE
            </div>
          </div>
        </div>

        {/* Automation + API + AI row */}
        <div className="mt-3 grid grid-cols-3 gap-3">
          {/* Automation arrows */}
          <div className="bg-[var(--coral)] p-2 nb-border-2 nb-shadow-sm">
            <div className="mb-1 text-center font-mono-label text-[8px] font-bold uppercase text-ink/70">
              Auto
            </div>
            <svg viewBox="0 0 50 40" className="mx-auto h-10 w-full" aria-hidden>
              <rect x="4" y="14" width="12" height="12" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.5" />
              <path d="M18 20 H30" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="3 3" />
              <path d="M28 16 L34 20 L28 24" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
              <rect x="34" y="14" width="12" height="12" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.5" />
            </svg>
          </div>
          {/* API nodes */}
          <div className="bg-[var(--cobalt)] p-2 nb-border-2 nb-shadow-sm">
            <div className="mb-1 text-center font-mono-label text-[8px] font-bold uppercase text-white/80">
              API
            </div>
            <svg viewBox="0 0 50 40" className="mx-auto h-10 w-full" aria-hidden>
              <circle cx="10" cy="10" r="5" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2.5" />
              <circle cx="40" cy="10" r="5" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2.5" />
              <circle cx="25" cy="32" r="5" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2.5" />
              <path d="M14 12 L21 28 M36 12 L29 28 M15 10 H35" stroke="var(--surface)" strokeWidth="2" />
            </svg>
          </div>
          {/* AI spark */}
          <div className="bg-cream p-2 nb-border-2 nb-shadow-sm">
            <div className="mb-1 text-center font-mono-label text-[8px] font-bold uppercase text-ink/70">
              AI
            </div>
            <svg viewBox="0 0 50 40" className="mx-auto h-10 w-full" aria-hidden>
              <path
                d="M25 4 L30 16 L42 17 L33 25 L36 37 L25 30 L14 37 L17 25 L8 17 L20 16 Z"
                fill="var(--yellow)"
                stroke="var(--ink)"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating decorative chips */}
      <div
        className="absolute -left-3 top-6 hidden rotate-[-8deg] bg-ink px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase text-cream nb-border-2 nb-shadow-sm sm:block animate-float"
        aria-hidden
      >
        build → ship
      </div>
      <div
        className="absolute -right-2 bottom-8 hidden rotate-[6deg] bg-[var(--teal)] px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase text-ink nb-border-2 nb-shadow-sm sm:block animate-float"
        style={{ animationDelay: "1.2s" } as React.CSSProperties}
        aria-hidden
      >
        v1.0 shipped
      </div>
      <div
        className="absolute -right-3 top-1/3 hidden rotate-[10deg] bg-[var(--coral)] px-2.5 py-1 font-mono-label text-[9px] font-bold uppercase text-ink nb-border-2 nb-shadow-sm lg:block animate-float"
        style={{ animationDelay: "0.6s" } as React.CSSProperties}
        aria-hidden
      >
        24/7 bot
      </div>
      <DecorativeShape
        kind="blob"
        color="var(--coral)"
        rotate={15}
        className="absolute -right-4 -top-4 h-10 w-10 opacity-90 sm:hidden"
      />
    </div>
  );
}
