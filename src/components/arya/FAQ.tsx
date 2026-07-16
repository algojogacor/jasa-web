"use client";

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
import { MessageCircle, ArrowUpRight } from "lucide-react";

/**
 * FAQ — accessible accordion of 16 Q&A pairs.
 *
 * Uses the shadcn/ui Accordion (Radix-based) with type="single" collapsible.
 * Each item is a self-contained nb-border-2 block with nb-shadow-sm and a
 * gap between siblings (so they read as separate cards, not a joined list).
 * The trigger is restyled to neobrutalism: bold uppercase font-display, no
 * underline, sharp corners, and the chevron is enlarged + recolored to ink.
 * When open, the trigger switches to the cream background so the open item
 * is visually distinct from its closed neighbors.
 *
 * Below the accordion: a "Masih ada pertanyaan?" CTA linking to WhatsApp.
 */
export function FAQ() {
  return (
    <Section id="faq" className="py-16 sm:py-24">
      <div className="mb-10 sm:mb-12">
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

        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {faq.map((item, i) => {
            const num = String(i + 1).padStart(2, "0");
            return (
              <AccordionItem
                key={`faq-${i}`}
                value={`faq-${i}`}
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
