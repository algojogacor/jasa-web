"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/**
 * CopySectionLink — small "#" anchor icon that copies the section URL on click.
 * Appears on hover/focus of its parent SectionHeader.
 * Shows a check + toast-free success state for 2s.
 */
export function CopySectionLink({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      track("section_link_copied", { section: id });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        /* noop */
      }
      document.body.removeChild(ta);
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      aria-label={copied ? "Tautan bagian disalin" : `Salin tautan ke bagian ${id}`}
      title={copied ? "Tersalin!" : "Salin tautan bagian"}
      className={cn(
        "inline-grid h-7 w-7 shrink-0 place-items-center bg-cream text-ink nb-border-2 nb-shadow-sm nb-pressable-sm transition-all",
        copied && "bg-[var(--teal)]",
        className
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
      ) : (
        <Link2 className="h-3.5 w-3.5" aria-hidden />
      )}
    </button>
  );
}
