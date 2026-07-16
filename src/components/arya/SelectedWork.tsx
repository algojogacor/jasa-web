"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, projectFilters, siteConfig, type Project } from "@/config/site";
import { Section, SectionHeader, MonoTag, NeobrutalButton } from "./primitives";
import { cn, accentBg } from "@/lib/utils";

export function SelectedWork() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.filter === filter);

  const featured = filtered.find((p) => p.layout === "featured");
  const sides = filtered.filter((p) => p.layout === "side");
  const experiments = filtered.filter((p) => p.layout === "experiment");

  return (
    <Section id="work" className="py-16 sm:py-24">
      <div className="mb-8 flex flex-col gap-6 sm:mb-12">
        <SectionHeader
          eyebrow="SELECTED WORK"
          number="S/03"
          title={
            <>
              BUILT, TESTED, <br className="hidden sm:block" />
              <span className="text-[var(--teal)]">SHIPPED.</span>
            </>
          }
          description="Beberapa proyek pilihan. Daftar lengkap tersedia di portfolio."
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter proyek">
          {projectFilters.map((f) => {
            const isActive = filter === f;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(f)}
                className={cn(
                  "font-mono-label text-xs font-bold uppercase tracking-wider nb-border-2 px-3 py-2 transition-all",
                  isActive
                    ? "bg-ink text-cream nb-shadow-sm translate-x-0 translate-y-0"
                    : "bg-cream text-ink hover:nb-shadow-sm hover:-translate-x-0.5 hover:-translate-y-0.5"
                )}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="bg-[var(--surface)] nb-border-4 nb-shadow-lg p-10 text-center">
          <p className="font-display text-2xl font-bold uppercase">Belum ada proyek di kategori ini.</p>
          <p className="mt-2 font-mono-label text-sm text-ink/60">
            Lihat portfolio lengkap untuk arsip seluruh proyek.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-6">
        {featured && <FeaturedProject project={featured} />}

        {sides.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {sides.map((p) => (
              <SideProject key={p.id} project={p} />
            ))}
          </div>
        )}

        {experiments.length > 0 && (
          <div className="grid grid-cols-1 gap-6">
            {experiments.map((p) => (
              <ExperimentProject key={p.id} project={p} />
            ))}
          </div>
        )}
      </div>

      {/* Portfolio CTA */}
      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <NeobrutalButton href={siteConfig.portfolioUrl} external color="yellow" size="lg">
          LIHAT SEMUA PROJECT <ArrowUpRight className="h-5 w-5" aria-hidden />
        </NeobrutalButton>
        <p className="font-mono-label text-xs text-ink/60">
          → {siteConfig.portfolioUrl.replace("https://", "")}
        </p>
      </div>
    </Section>
  );
}

function PlaceholderBadge() {
  return (
    <MonoTag color="coral" className="absolute left-3 top-3 z-10">
      ● PLACEHOLDER
    </MonoTag>
  );
}

function StatusTag({ status }: { status: Project["status"] }) {
  const colorMap: Record<Project["status"], "yellow" | "teal" | "cobalt" | "coral" | "ink"> = {
    SHIPPED: "teal",
    "IN PROGRESS": "yellow",
    PROTOTYPE: "cobalt",
    PLACEHOLDER: "coral",
  };
  return <MonoTag color={colorMap[status]}>{status}</MonoTag>;
}

function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden nb-border-2 nb-shadow-sm",
        accentBg[project.accent],
        className
      )}
    >
      {project.isPlaceholder && <PlaceholderBadge />}
      {/* Stylized abstract visual */}
      <div className="flex h-full min-h-[180px] flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono-label text-xs font-bold uppercase text-ink/70">
            {project.filter}
          </span>
          <StatusTag status={project.status} />
        </div>
        <div className="grid place-items-center py-4">
          <svg viewBox="0 0 80 80" className="h-20 w-20 opacity-90" aria-hidden>
            <rect x="10" y="14" width="60" height="52" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
            <path d="M10 26 H70" stroke="var(--ink)" strokeWidth="3" />
            <circle cx="18" cy="20" r="2" fill="var(--ink)" />
            <circle cx="25" cy="20" r="2" fill="var(--ink)" />
            <rect x="18" y="34" width="22" height="4" fill="var(--ink)" />
            <rect x="18" y="42" width="44" height="3" fill="var(--ink)" opacity="0.35" />
            <rect x="18" y="50" width="34" height="3" fill="var(--ink)" opacity="0.35" />
            <rect x="18" y="58" width="18" height="6" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
          </svg>
        </div>
        <div className="font-mono-label text-[10px] font-bold uppercase text-ink/60">
          PREVIEW / REPLACE WITH REAL
        </div>
      </div>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 gap-0 bg-[var(--surface)] nb-border-4 nb-shadow-lg lg:grid-cols-2">
      <div className="p-4 sm:p-6">
        <ProjectVisual project={project} className="h-full min-h-[260px]" />
      </div>
      <div className="flex flex-col gap-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <MonoTag color="ink">{project.type}</MonoTag>
          <StatusTag status={project.status} />
        </div>
        <h3 className="font-display text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
          {project.title}
        </h3>
        <div className="space-y-3 text-sm leading-relaxed text-ink/80">
          <div>
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
              Masalah
            </p>
            <p className="mt-1">{project.problem}</p>
          </div>
          <div>
            <p className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/50">
              Yang dibangun
            </p>
            <p className="mt-1">{project.built}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tech.map((t) => (
            <MonoTag key={t} color="cream">
              {t}
            </MonoTag>
          ))}
        </div>
        <div className="mt-auto pt-3">
          <NeobrutalButton href={project.href} external color="ink" size="sm">
            View Project <ArrowUpRight className="h-4 w-4" aria-hidden />
          </NeobrutalButton>
        </div>
      </div>
    </article>
  );
}

function SideProject({ project }: { project: Project }) {
  return (
    <article className="flex flex-col bg-[var(--surface)] nb-border-4 nb-shadow">
      <div className="p-3">
        <ProjectVisual project={project} className="h-44" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <MonoTag color="ink">{project.type}</MonoTag>
          <StatusTag status={project.status} />
        </div>
        <h3 className="font-display text-xl font-black uppercase leading-tight tracking-tight sm:text-2xl">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink/75">{project.problem}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <MonoTag key={t} color="cream">
              {t}
            </MonoTag>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-3">
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 bg-ink px-4 py-3 font-display text-xs font-bold uppercase tracking-wide text-cream nb-border-2 nb-shadow-sm nb-pressable-sm"
          >
            View Project <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

function ExperimentProject({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 gap-0 bg-ink text-cream nb-border-4 nb-shadow-lg sm:grid-cols-[200px_1fr]">
      <div className="p-4">
        <div className={cn("h-full min-h-[140px] nb-border-2 nb-shadow-sm", accentBg[project.accent])}>
          <div className="grid h-full place-items-center p-4">
            <svg viewBox="0 0 60 60" className="h-14 w-14" aria-hidden>
              <path
                d="M30 6 L36 22 L54 24 L40 36 L44 54 L30 44 L16 54 L20 36 L6 24 L24 22 Z"
                fill="var(--surface)"
                stroke="var(--ink)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-5">
        <div className="flex items-center gap-2">
          <MonoTag color="yellow">EXPERIMENT</MonoTag>
          <StatusTag status={project.status} />
        </div>
        <h3 className="font-display text-xl font-black uppercase tracking-tight sm:text-2xl">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-cream/75">{project.problem}</p>
        <p className="text-sm leading-relaxed text-cream/75">{project.built}</p>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 font-display text-sm font-bold uppercase text-[var(--yellow)] nb-underline"
          style={{ backgroundImage: "linear-gradient(var(--ink), var(--ink))" }}
        >
          Lihat di portfolio <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </article>
  );
}
