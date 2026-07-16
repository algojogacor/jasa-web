"use client";

import { useEffect, useState } from "react";
import { Twitter, Facebook, Linkedin, Link2, Check, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { track } from "@/lib/analytics";

/**
 * ShareToSocial — neobrutalism share buttons for the current page URL.
 * Includes Twitter/X, Facebook, LinkedIn, and copy-link.
 * Hydration-safe: uses mounted guard to read window.location only on client.
 */
export function ShareToSocial({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const { toast } = useToast();

  // Read URL only after mount to avoid hydration mismatch
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShareUrl(window.location.href);
  }, []);

  const shareText = "ARYA — Web Developer / Digital Builder. Websites, systems, bots, AI. Built to actually work.";

  const platforms = [
    {
      name: "Twitter",
      icon: Twitter,
      color: "bg-[var(--cobalt)]",
      href: shareUrl
        ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
        : "#",
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "bg-[var(--cobalt)]",
      href: shareUrl
        ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
        : "#",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "bg-[var(--teal)]",
      href: shareUrl
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
        : "#",
    },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      track("share_link_copied", { section: "about" });
      toast({
        title: "Tautan disalin!",
        description: "Bagikan ke teman atau kolega.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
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
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center gap-2">
        <Share2 className="h-4 w-4 text-ink/60" aria-hidden />
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
          Bagikan halaman ini
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {platforms.map((p) => {
          const Icon = p.icon;
          return (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Bagikan ke ${p.name}`}
              title={`Bagikan ke ${p.name}`}
              onClick={() => track("social_share", { platform: p.name.toLowerCase(), section: "about" })}
              className={cn(
                "grid h-10 w-10 place-items-center text-white nb-border-2 nb-shadow-sm nb-pressable-sm",
                p.color
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
            </a>
          );
        })}
        <button
          type="button"
          onClick={copyLink}
          aria-label="Salin tautan halaman"
          title="Salin tautan"
          className={cn(
            "grid h-10 w-10 place-items-center nb-border-2 nb-shadow-sm nb-pressable-sm transition-colors",
            copied ? "bg-[var(--teal)] text-ink" : "bg-cream text-ink"
          )}
        >
          {copied ? (
            <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
          ) : (
            <Link2 className="h-4 w-4" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}
