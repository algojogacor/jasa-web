import { ArrowUpRight, Mail, Github, Instagram, MessageCircle } from "lucide-react";
import { siteConfig, footer } from "@/config/site";
import { DecorativeShape } from "./primitives";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="bg-ink text-cream"
      style={{ borderTop: "4px solid var(--ink)" }}
    >
      {/* Top band */}
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid h-12 w-12 place-items-center bg-[var(--coral)] text-ink nb-border-2 font-display text-2xl font-black"
              >
                A
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-black tracking-tight">ARYA</span>
                <span className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/60">
                  {siteConfig.roleLabel}
                </span>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-cream/70">
              {siteConfig.supportingStatement}
            </p>
            <div className="inline-flex w-fit items-center gap-2 bg-cream/10 px-3 py-1.5 nb-border-2 border-cream/30">
              <span
                aria-hidden
                className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--teal)]"
              />
              <span className="font-mono-label text-xs font-bold uppercase tracking-wider text-cream/80">
                {siteConfig.availabilityStatus}
              </span>
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-3">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/40">
              Navigate
            </p>
            {footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-display text-sm font-bold uppercase text-cream/80 transition-colors hover:text-[var(--yellow)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/40">
              Contact
            </p>
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase text-cream/80 transition-colors hover:text-[var(--teal)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase text-cream/80 transition-colors hover:text-[var(--teal)]"
            >
              <Mail className="h-4 w-4" aria-hidden /> Email
            </a>
            <p className="font-mono-label text-xs text-cream/50 break-words">
              {siteConfig.contact.email}
            </p>
            <p className="font-mono-label text-xs text-cream/50">
              {siteConfig.contact.whatsappDisplay}
            </p>
          </div>

          {/* Social + Portfolio */}
          <div className="flex flex-col gap-3">
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/40">
              Elsewhere
            </p>
            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase text-[var(--yellow)] transition-colors hover:text-cream"
            >
              Portfolio <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase text-cream/80 transition-colors hover:text-[var(--teal)]"
            >
              <Github className="h-4 w-4" aria-hidden /> GitHub
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase text-cream/80 transition-colors hover:text-[var(--coral)]"
            >
              <Instagram className="h-4 w-4" aria-hidden /> Instagram
            </a>
          </div>
        </div>

        {/* Microcopy */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t-2 border-cream/20 pt-8 sm:flex-row sm:justify-between">
          <p className="font-display text-base font-bold uppercase tracking-wide text-cream/90 sm:text-lg">
            {footer.microcopy}
          </p>
          <div className="flex items-center gap-3">
            <DecorativeShape kind="star" color="var(--yellow)" className="h-5 w-5" />
            <p className="font-mono-label text-xs text-cream/50">
              © {year} ARYA. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
