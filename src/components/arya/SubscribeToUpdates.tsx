"use client";

import { useEffect, useState } from "react";
import { Bell, Check, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

const SUB_KEY = "arya-subscribe-email";

/**
 * SubscribeToUpdates — privacy-friendly update notification signup.
 * Stores email locally (no backend) + generates a mailto link for actual
 * subscription request. Honest: "Kamu akan dihubungi saat ada update baru."
 */
export function SubscribeToUpdates({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SUB_KEY);
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEmail(stored);
        setSaved(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSubmitting(true);
    try {
      // Save to localStorage as backup
      try {
        localStorage.setItem(SUB_KEY, email);
      } catch {
        /* ignore */
      }
      // Save to database via API
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.ok) {
        setSaved(true);
        setSubmitted(true);
        track("subscribe_submitted", { email_domain: email.split("@")[1] });
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        setError(data.error || "Gagal. Coba lagi.");
        setTimeout(() => setError(""), 3000);
      }
    } catch {
      // Network error — still save locally, allow mailto confirmation
      setSaved(true);
      setSubmitted(true);
      track("subscribe_submitted", { email_domain: email.split("@")[1] });
      setTimeout(() => setSubmitted(false), 3000);
    }
    setSubmitting(false);
  }

  function handleUnsubscribe() {
    try {
      localStorage.removeItem(SUB_KEY);
    } catch {
      /* ignore */
    }
    setEmail("");
    setSaved(false);
    track("subscribe_unsubscribed");
  }

  const mailtoHref = `mailto:hello@aryariap.my.id?subject=${encodeURIComponent("Subscribe to ARYA updates")}&body=${encodeURIComponent(`Halo Arya, saya ingin berlangganan update untuk email: ${email}`)}`;

  return (
    <div className={cn("bg-[var(--surface)] nb-border-2 nb-shadow-sm p-4", className)}>
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center bg-[var(--coral)] nb-border-2">
          <Bell className="h-4 w-4 text-ink" aria-hidden />
        </span>
        <div>
          <h3 className="font-display text-sm font-black uppercase tracking-tight text-ink">
            Update Notif
          </h3>
          <p className="font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/50">
            Dapatkan info proyek & fitur baru
          </p>
        </div>
      </div>

      {saved ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2 bg-[var(--teal)] p-2 nb-border-2">
            <Check className="h-4 w-4 shrink-0" strokeWidth={3} aria-hidden />
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink">
              Tersimpan! {submitted ? "Cek emailmu." : ""}
            </p>
          </div>
          <a
            href={mailtoHref}
            className="flex items-center justify-center gap-1.5 bg-ink px-3 py-2 font-display text-xs font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow-sm nb-pressable-sm"
          >
            Konfirmasi via email <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <button
            type="button"
            onClick={handleUnsubscribe}
            className="w-full font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50 underline hover:text-ink"
          >
            Berhenti berlangganan
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="kamu@email.com"
            required
            aria-label="Email untuk berlangganan update"
            className="h-10 w-full bg-cream px-3 font-sans text-sm nb-border-2 nb-shadow-sm placeholder:text-ink/40 focus:nb-shadow focus:-translate-x-0.5 focus:-translate-y-0.5"
          />
          {error && (
            <p role="alert" className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-[var(--coral)]">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink px-3 py-2.5 font-display text-xs font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow-sm nb-pressable-sm disabled:opacity-60"
          >
            {submitting ? "Menyimpan..." : "Berlangganan"}
          </button>
          <p className="font-mono-label text-[9px] leading-relaxed text-ink/50">
            Email disimpan di database + lokal. Konfirmasi via email untuk aktif.
          </p>
        </form>
      )}
    </div>
  );
}
