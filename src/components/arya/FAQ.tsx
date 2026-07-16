"use client";

import { useMemo, useState } from "react";
import { faq, siteConfig } from "@/config/site";
import {
  Section,
  SectionHeader,
  NeobrutalButton,
  DecorativeShape,
} from "./primitives";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { MessageCircle, ArrowUpRight, Search, X } from "lucide-react";
import { track } from "@/lib/analytics";

/**
 * FAQ — accessible accordion of 16 Q&A pairs with search/filter.
 *
 * Uses the shadcn/ui Accordion (Radix-based) with type="single" collapsible.
 * Each item is a self-contained nb-border-2 block with nb-shadow-sm and a
 * gap between siblings (so they read as separate cards, not a joined list).
 * The trigger is restyled to neobrutalism: bold uppercase font-display, no
 * underline, sharp corners, and the chevron is enlarged + recolored to ink.
 * When open, the trigger switches to the cream background so the open item
 * is visually distinct from its closed neighbors.
 *
 * Search input filters questions by keyword (matches Q + A text).
 * Below the accordion: a "Masih ada pertanyaan?" CTA linking to WhatsApp.
 */
export function FAQ() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return faq.map((item, i) => ({ ...item, originalIndex: i }));
    const q = query.toLowerCase();
    return faq
      .map((item, i) => ({ ...item, originalIndex: i }))
      .filter(
        (item) =>
          item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      );
  }, [query]);

  function handleSearch(value: string) {
    setQuery(value);
    if (value.length > 2) {
      track("faq_search", { query_length: value.length });
    }
  }

  function clearSearch() {
    setQuery("");
  }

  return (
    <Section id="faq" className="py-16 sm:py-24">
      <div className="mb-8 sm:mb-10">
        <SectionHeader
          eyebrow="FAQ"
          number="S/14"
          sectionId="faq"
          title={
            <>
              PERTANYAAN YANG <br className="hidden sm:block" />
              SERING <span className="text-[var(--cobalt)]">DIAJUKAN.</span>
            </>
          }
          description="Jawaban singkat untuk pertanyaan paling sering. Untuk kasus spesifik, lebih baik dibahas langsung."
        />
      </div>

      <div className="relative mx-auto max-w-3xl">
        {/* Decorative shape peeking from the right on large screens */}
        <DecorativeShape
          kind="star"
          color="var(--yellow)"
          rotate={-12}
          className="pointer-events-none absolute -right-6 -top-8 hidden h-12 w-12 opacity-80 lg:block"
        />

        {/* Search input */}
        <div className="mb-6 flex items-center gap-2 bg-[var(--surface)] nb-border-2 nb-shadow-sm px-3 py-2">
          <Search className="h-5 w-5 shrink-0 text-ink/40" aria-hidden />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Cari pertanyaan... (mis. 'bot', 'harga', 'revisi')"
            aria-label="Cari pertanyaan FAQ"
            className="flex-1 bg-transparent font-sans text-sm text-ink placeholder:text-ink/40 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Hapus pencarian"
              className="grid h-7 w-7 shrink-0 place-items-center bg-cream nb-border-2 nb-pressable-sm"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
          <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50 shrink-0">
            {filtered.length}/{faq.length}
          </span>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="bg-[var(--surface)] nb-border-2 nb-shadow-sm p-8 text-center">
            <p className="font-display text-lg font-black uppercase text-ink">
              Tidak ada hasil untuk &quot;{query}&quot;
            </p>
            <p className="mt-2 font-mono-label text-xs text-ink/60">
              Coba kata kunci lain atau tanya langsung via WhatsApp.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="mt-4 inline-flex items-center gap-1.5 bg-ink px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow-sm nb-pressable-sm"
            >
              Tampilkan semua
            </button>
          </div>
        ) : (
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {filtered.map((item) => {
              const num = String(item.originalIndex + 1).padStart(2, "0");
              return (
                <AccordionItem
                  key={`faq-${item.originalIndex}`}
                  value={`faq-${item.originalIndex}`}
                  className="overflow-hidden bg-[var(--surface)] nb-border-2 nb-shadow-sm border-b-2 last:border-b-2"
                >
                  <AccordionTrigger
                    className={cn(
                      "group flex flex-1 items-center justify-between gap-3 rounded-none px-4 py-4 text-left no-underline hover:no-underline sm:px-5",
                      "bg-[var(--surface)] transition-colors hover:bg-cream data-[state=open]:bg-cream",
                      "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--cobalt)]",
                      // Enlarge + recolor the auto-injected chevron
                      "[&>svg]:h-5 [&>svg]:w-5 [&>svg]:shrink-0 [&>svg]:text-ink [&>svg]:translate-y-0"
                    )}
                  >
                    <span className="flex flex-1 items-center gap-3">
                      <span className="font-mono-label text-xs font-bold text-ink/40 shrink-0">
                        Q{num}
                      </span>
                      <span className="font-display text-sm font-extrabold uppercase leading-tight tracking-tight text-ink sm:text-base">
                        {item.q}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4 sm:px-5">
                    <div className="border-t-2 border-ink/15 pt-3 pl-9">
                      <p className="text-sm leading-relaxed text-ink/80 sm:text-base">
                        {item.a}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        )}

        {/* "Masih ada pertanyaan?" CTA */}
        <div
          className="mt-8 nb-border-2 nb-shadow-sm p-5 sm:mt-10 sm:p-6"
          style={{ backgroundColor: "var(--yellow)" }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <MessageCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-ink"
                aria-hidden
                strokeWidth={2.5}
              />
              <p className="text-sm font-medium leading-relaxed text-ink sm:text-base">
                Masih ada pertanyaan? Chat langsung via WhatsApp atau kirim
                project brief.
              </p>
            </div>
            <NeobrutalButton
              href={siteConfig.contact.whatsappLink}
              external
              color="ink"
              size="md"
              ariaLabel="Chat via WhatsApp"
              className="shrink-0"
            >
              CHAT WHATSAPP
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </NeobrutalButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default FAQ;
