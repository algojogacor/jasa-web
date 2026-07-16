"use client";

import { useEffect, useState, useCallback } from "react";
import { Command as CommandPrimitive } from "cmdk";
import { Search, CornerDownLeft, ArrowUpRight, MessageCircle, Moon, Sun, type LucideIcon } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

type CommandItem = {
  id: string;
  label: string;
  hint?: string;
  icon: LucideIcon;
  group: "Navigate" | "Actions" | "External";
  keywords?: string;
  action: () => void;
};

/**
 * CommandPalette — Cmd+K / Ctrl+K power-user navigation.
 * Custom neobrutalism styling over cmdk primitives.
 * Fuzzy search across sections + quick actions (theme, WhatsApp, portfolio).
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const jumpTo = useCallback((href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    track("command_palette_navigate", { target: href });
    setOpen(false);
  }, []);

  const toggleTheme = useCallback(() => {
    const isDark = document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", !isDark);
    try {
      localStorage.setItem("theme", isDark ? "light" : "dark");
    } catch {
      /* ignore */
    }
    track("theme_toggle", { theme: isDark ? "light" : "dark" });
    setOpen(false);
  }, []);

  const openExternal = useCallback((url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    track("external_link_open", { url });
    setOpen(false);
  }, []);

  // Build command items
  const items: CommandItem[] = [
    ...navLinks.map((l) => ({
      id: l.id,
      label: l.label,
      hint: "Section",
      icon: Search,
      group: "Navigate" as const,
      action: () => jumpTo(l.href),
    })),
    { id: "build", label: "Build Index", hint: "Section", icon: Search, group: "Navigate", action: () => jumpTo("#build") },
    { id: "categories", label: "Categories", hint: "Section", icon: Search, group: "Navigate", action: () => jumpTo("#categories") },
    { id: "packages", label: "Packages", hint: "Section", icon: Search, group: "Navigate", action: () => jumpTo("#packages") },
    { id: "responsibilities", label: "Responsibilities", hint: "Section", icon: Search, group: "Navigate", action: () => jumpTo("#responsibilities") },
    { id: "estimator", label: "Budget Estimator", hint: "Tool", icon: Search, group: "Navigate", action: () => jumpTo("#estimator") },
    { id: "quiz", label: "Project Fit Quiz", hint: "Tool", icon: Search, group: "Navigate", action: () => jumpTo("#quiz") },
    { id: "existing-review", label: "Technical Review", hint: "Section", icon: Search, group: "Navigate", action: () => jumpTo("#existing-review") },
    { id: "start-project", label: "Project Form", hint: "Section", icon: Search, group: "Navigate", action: () => jumpTo("#start-project") },
    { id: "top", label: "Back to Top", hint: "Action", icon: Search, group: "Navigate", action: () => jumpTo("#top") },
    { id: "theme", label: "Toggle Dark Mode", hint: "Action", icon: Sun, group: "Actions", keywords: "dark light theme", action: toggleTheme },
    { id: "whatsapp", label: "Chat via WhatsApp", hint: "External", icon: MessageCircle, group: "External", keywords: "contact wa", action: () => openExternal(siteConfig.contact.whatsappLink) },
    { id: "portfolio", label: "Open Portfolio", hint: "External", icon: ArrowUpRight, group: "External", keywords: "projects work", action: () => openExternal(siteConfig.portfolioUrl) },
    { id: "github", label: "GitHub", hint: "External", icon: ArrowUpRight, group: "External", action: () => openExternal(siteConfig.social.github) },
    { id: "instagram", label: "Instagram", hint: "External", icon: ArrowUpRight, group: "External", action: () => openExternal(siteConfig.social.instagram) },
  ];

  // Keyboard shortcut: Cmd+K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) track("command_palette_open", { method: "keyboard" });
          return !o;
        });
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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

  const groups: CommandItem["group"][] = ["Navigate", "Actions", "External"];

  return (
    <>
      {/* Trigger hint — subtle, fixed bottom-center on desktop */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka command palette"
        className="fixed bottom-5 left-1/2 z-[54] hidden -translate-x-1/2 items-center gap-2 bg-cream/95 px-3 py-1.5 font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/60 nb-border-2 nb-shadow-sm backdrop-blur-sm hover:text-ink lg:flex"
      >
        <Search className="h-3.5 w-3.5" aria-hidden />
        <span>Press</span>
        <kbd className="bg-ink px-1.5 py-0.5 font-mono-label text-[10px] font-bold text-cream">⌘K</kbd>
        <span>to search</span>
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[75] flex items-start justify-center p-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div
            className="absolute inset-0 bg-ink/50"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative w-full max-w-xl bg-[var(--surface)] nb-border-4 nb-shadow-lg overflow-hidden">
            <CommandPrimitive
              className="flex flex-col"
              value={search}
              onValueChange={setSearch}
              loop
            >
              {/* Search input */}
              <div
                className="flex items-center gap-3 border-b-[3px] border-ink px-4 py-3"
                style={{ borderBottom: "3px solid var(--ink)" }}
              >
                <Search className="h-5 w-5 shrink-0 text-ink/50" aria-hidden />
                <CommandPrimitive.Input
                  placeholder="Cari bagian, aksi, atau tautan..."
                  className="flex-1 bg-transparent font-sans text-base text-ink placeholder:text-ink/40 focus:outline-none"
                  autoFocus
                />
                <kbd className="bg-cream px-1.5 py-0.5 font-mono-label text-[10px] font-bold text-ink/60 nb-border-2">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <CommandPrimitive.List className="max-h-[50vh] overflow-y-auto p-2">
                <CommandPrimitive.Empty>
                  <p className="px-3 py-6 text-center font-mono-label text-xs font-semibold uppercase tracking-wider text-ink/50">
                    Tidak ada hasil untuk &quot;{search}&quot;
                  </p>
                </CommandPrimitive.Empty>

                {groups.map((group) => {
                  const groupItems = items.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <CommandPrimitive.Group
                      key={group}
                      heading={group}
                      className="mb-1 last:mb-0"
                    >
                      {groupItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <CommandPrimitive.Item
                            key={item.id}
                            value={`${item.label} ${item.hint ?? ""} ${item.keywords ?? ""}`}
                            onSelect={() => item.action()}
                            className="group flex cursor-pointer items-center gap-3 px-3 py-2.5 font-sans text-sm text-ink data-[selected=true]:bg-ink data-[selected=true]:text-cream"
                          >
                            <Icon className="h-4 w-4 shrink-0 opacity-70 group-data-[selected=true]:opacity-100" aria-hidden />
                            <span className="flex-1 font-semibold">{item.label}</span>
                            {item.hint && (
                              <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider opacity-50 group-data-[selected=true]:opacity-80">
                                {item.hint}
                              </span>
                            )}
                            <CornerDownLeft
                              className="h-3.5 w-3.5 shrink-0 opacity-0 group-data-[selected=true]:opacity-70"
                              aria-hidden
                            />
                          </CommandPrimitive.Item>
                        );
                      })}
                    </CommandPrimitive.Group>
                  );
                })}
              </CommandPrimitive.List>

              {/* Footer */}
              <div
                className="flex items-center justify-between gap-2 border-t-2 border-ink/15 px-4 py-2"
                style={{ borderTop: "2px solid color-mix(in srgb, var(--ink) 15%, transparent)" }}
              >
                <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
                  ARYA · CMD+K
                </span>
                <span className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
                  ↑↓ navigate · ↵ select
                </span>
              </div>
            </CommandPrimitive>
          </div>
        </div>
      )}
    </>
  );
}
