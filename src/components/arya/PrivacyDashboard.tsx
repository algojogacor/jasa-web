"use client";

import { useEffect, useState } from "react";
import { Shield, Trash2, Download, X, BarChart3 } from "lucide-react";
import { getEvents, clearEvents, getConsentState, setAnalyticsEnabled, type AnalyticsEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * PrivacyDashboard — transparency modal showing stored analytics events.
 * Accessible via a footer link. Lets users view, export, and clear their data.
 * Also shows consent state + toggle.
 */
export function PrivacyDashboard() {
  const [open, setOpen] = useState(false);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);

  function refresh() {
    setEvents(getEvents());
    setConsent(getConsentState());
  }

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEvents(getEvents());
      setConsent(getConsentState());
    }
  }, [open]);

  // Lock scroll when open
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
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function handleClear() {
    clearEvents();
    refresh();
  }

  function handleExport() {
    const data = JSON.stringify(events, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "arya-analytics-events.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleConsentToggle() {
    const newState = consent === "granted" ? false : true;
    setAnalyticsEnabled(newState);
    setConsent(newState ? "granted" : "denied");
  }

  // Group events by type for summary
  const summary = events.reduce<Record<string, number>>((acc, e) => {
    acc[e.type] = (acc[e.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <>
      {/* Trigger link — placed by parent (Footer) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka dashboard privasi"
        className="inline-flex items-center gap-1.5 font-mono-label text-xs font-bold uppercase tracking-wider text-cream/60 hover:text-[var(--teal)] transition-colors"
      >
        <Shield className="h-3.5 w-3.5" aria-hidden />
        Privasi
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard privasi"
        >
          <div
            className="absolute inset-0 bg-ink/60"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden bg-[var(--surface)] nb-border-4 nb-shadow-lg flex flex-col">
            {/* Header */}
            <div
              className="flex items-center justify-between gap-3 border-b-[3px] border-ink bg-ink px-5 py-4 text-cream"
              style={{ borderBottom: "3px solid var(--ink)" }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center bg-[var(--teal)] nb-border-2">
                  <Shield className="h-5 w-5 text-ink" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-lg font-black uppercase tracking-tight">
                    Dashboard Privasi
                  </h2>
                  <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-cream/60">
                    Data yang disimpan di browser kamu
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center bg-cream text-ink nb-border-2 nb-shadow-sm nb-pressable-sm"
                aria-label="Tutup dashboard privasi"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            {/* Content — scrollable */}
            <div className="flex-1 overflow-y-auto p-5">
              {/* Consent status */}
              <div className="mb-5 flex items-center justify-between gap-3 bg-cream p-3 nb-border-2">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-ink/60" aria-hidden />
                  <div>
                    <p className="font-display text-sm font-bold uppercase text-ink">
                      Status tracking
                    </p>
                    <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60">
                      {consent === "granted" ? "● Diizinkan" : consent === "denied" ? "○ Ditolak" : "Belum ada pilihan"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleConsentToggle}
                  className={cn(
                    "px-3 py-2 font-mono-label text-xs font-bold uppercase tracking-wider nb-border-2 nb-shadow-sm nb-pressable-sm",
                    consent === "granted" ? "bg-[var(--coral)] text-ink" : "bg-[var(--teal)] text-ink"
                  )}
                >
                  {consent === "granted" ? "Tolak" : "Izinkan"}
                </button>
              </div>

              {/* Summary */}
              <div className="mb-5">
                <h3 className="mb-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
                  Ringkasan ({events.length} event)
                </h3>
                {Object.keys(summary).length === 0 ? (
                  <p className="font-mono-label text-xs text-ink/50">
                    Belum ada event tercatat.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(summary).map(([type, count]) => (
                      <span
                        key={type}
                        className="inline-flex items-center gap-1.5 bg-cream px-2.5 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink nb-border-2"
                      >
                        {type}
                        <span className="grid h-4 min-w-4 place-items-center bg-ink px-1 text-cream">
                          {count}
                        </span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Events list */}
              {events.length > 0 && (
                <div className="mb-5">
                  <h3 className="mb-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink/70">
                    Event terbaru
                  </h3>
                  <ul className="max-h-48 space-y-1 overflow-y-auto nb-border-2 bg-cream p-2">
                    {events.slice(-20).reverse().map((e) => (
                      <li
                        key={e.id}
                        className="flex items-center gap-2 border-b border-ink/10 py-1 last:border-b-0 font-mono-label text-[10px]"
                      >
                        <span className="text-ink/40 tabular-nums">
                          {new Date(e.timestamp).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                        </span>
                        <span className="font-bold text-ink">{e.type}</span>
                        {e.data && Object.keys(e.data).length > 0 && (
                          <span className="text-ink/50 truncate">
                            {JSON.stringify(e.data)}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Info */}
              <div className="mb-5 bg-[var(--yellow)]/30 p-3 nb-border-2">
                <p className="text-xs leading-relaxed text-ink/80">
                  <span className="font-mono-label font-bold uppercase">Info: </span>
                  Semua data di atas disimpan hanya di browser kamu (localStorage). Tidak ada
                  yang dikirim ke server eksternal. Kamu bisa menghapus kapan saja.
                </p>
              </div>
            </div>

            {/* Footer actions */}
            <div
              className="flex items-center justify-between gap-2 border-t-2 border-ink/15 px-5 py-3"
              style={{ borderTop: "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
            >
              <button
                type="button"
                onClick={handleExport}
                disabled={events.length === 0}
                className="inline-flex items-center gap-1.5 bg-cream px-3 py-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink nb-border-2 nb-shadow-sm nb-pressable-sm disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                Export
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={events.length === 0}
                className="inline-flex items-center gap-1.5 bg-[var(--coral)] px-3 py-2 font-mono-label text-xs font-bold uppercase tracking-wider text-ink nb-border-2 nb-shadow-sm nb-pressable-sm disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
                Hapus semua
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
