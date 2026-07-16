"use client";

import { useEffect, useState } from "react";
import { Cookie, Check, X, BarChart3 } from "lucide-react";
import { enableAnalytics } from "@/config/site";
import { getConsentState, setAnalyticsEnabled, track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * CookieConsent — privacy-friendly consent banner.
 * Shows on first visit (or if no consent stored).
 * Grants/denies local analytics tracking (localStorage only, no external service).
 * Respects prior choice via localStorage "arya-analytics-consent".
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const consent = getConsentState();
    if (consent === null && enableAnalytics) {
      setVisible(true);
    } else if (consent === "granted") {
      setAnalyticsEnabled(true);
    }
  }, []);

  function grant() {
    setAnalyticsEnabled(true);
    track("consent_granted");
    setVisible(false);
  }

  function deny() {
    setAnalyticsEnabled(false);
    setVisible(false);
  }

  if (!mounted || !visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Pemberitahuan privasi"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[80] p-4 sm:p-6"
    >
      <div className="mx-auto max-w-3xl bg-[var(--surface)] nb-border-4 nb-shadow-lg p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* Icon */}
          <div className="hidden shrink-0 sm:block">
            <span className="grid h-12 w-12 place-items-center bg-[var(--yellow)] nb-border-2 nb-shadow-sm">
              <Cookie className="h-6 w-6 text-ink" aria-hidden />
            </span>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-ink/60" aria-hidden />
              <h2 className="font-display text-base font-black uppercase tracking-tight text-ink sm:text-lg">
                Privasi kamu penting
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-ink/75 sm:text-sm">
              Situs ini menyimpan statistik kunjungan secara lokal di browser kamu (bukan server eksternal)
              untuk memahami bagian mana yang berguna. Tidak ada data pribadi yang dikirim ke mana pun.
              Kamu bisa mengubah pilihan ini kapan saja.
            </p>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={deny}
              className="inline-flex items-center gap-1.5 bg-cream px-3 py-2.5 font-display text-xs font-bold uppercase tracking-wide text-ink nb-border-2 nb-shadow-sm nb-pressable-sm"
              aria-label="Tolak tracking"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
              Tolak
            </button>
            <button
              type="button"
              onClick={grant}
              className="inline-flex items-center gap-1.5 bg-ink px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow nb-pressable-sm"
              aria-label="Izinkan tracking"
            >
              <Check className="h-3.5 w-3.5" aria-hidden />
              Izinkan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
