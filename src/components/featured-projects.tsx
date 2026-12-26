"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import type { CaseStudy } from "@/lib/mdx";
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  WordReveal,
  HairlineRule,
} from "@/components/motion-primitives";
import { ArchitectureBlueprint } from "@/components/architecture-blueprint";
import { cn } from "@/lib/utils";

const BADGE_MAP = {
  cyan: "border-[var(--accent-cyan)]/35 bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)]",
  emerald:
    "border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]",
  indigo:
    "border-[var(--accent-indigo)]/35 bg-[var(--accent-indigo)]/10 text-[var(--accent-indigo)]",
};

const SPOTLIGHT_MAP = {
  cyan: "rgba(56, 189, 248, 0.14)",
  emerald: "rgba(52, 211, 153, 0.14)",
  indigo: "rgba(129, 140, 248, 0.14)",
};

export function FeaturedProjects({ projects }: { projects: CaseStudy[] }) {
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-cyan)]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
              <WordReveal text="Featured Case Studies" />
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              Six shipped products spanning open-source Dart tooling, Play Store apps,
              real-time WebSockets, and full-stack commerce — each broken down by problem,
              architecture, and engineering decisions.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-cyan)]"
          >
            <FolderGit2 className="h-4 w-4 text-[var(--accent-cyan)]" />
            <span>Full Archive</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <HairlineRule className="mt-8" />

        <StaggerContainer
          stagger={0.07}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {projects.map((project, idx) => {
            const { frontmatter: fm } = project;
            return (
              <StaggerItem key={project.slug} className="h-full">
                <div className="h-full">
                  <SpotlightCard
                    tilt
                    spotlightColor={SPOTLIGHT_MAP[fm.accent]}
                    className="h-full p-5 sm:p-6"
                  >
                    <div className="flex h-full flex-col">
                      {/* Header Row */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                            0{idx + 1}
                          </span>
                          <span
                            className={cn(
                              "rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide uppercase",
                              BADGE_MAP[fm.accent]
                            )}
                          >
                            {fm.category}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[var(--fg-muted)]">
                          {fm.year}
                        </span>
                      </div>

                      {/* Animated Architecture Preview */}
                      <div className="mt-4 transition-transform duration-500 ease-out group-hover:scale-[1.012]">
                        <ArchitectureBlueprint kind={fm.blueprint} />
                      </div>

                      {/* Copy */}
                      <div className="mt-5 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--fg)]">
                            {fm.title}
                          </h3>
                          <span className="font-mono text-[10px] text-[var(--accent-emerald)]">
                            {fm.status.split("·")[0].trim()}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                          {fm.summary}
                        </p>

                        {/* Metrics strip */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {fm.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-secondary)]"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Footer */}
                      <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:text-[var(--accent-cyan)]"
                        >
                          Read Case Study
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                        <div className="flex items-center gap-3 text-xs font-medium text-[var(--fg-muted)]">
                          {fm.pubDevUrl ? (
                            <a
                              href={fm.pubDevUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 hover:text-[var(--accent-cyan)]"
                            >
                              pub.dev
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                          {fm.playStoreUrl ? (
                            <a
                              href={fm.playStoreUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 hover:text-[var(--accent-emerald)]"
                            >
                              Play Store
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                          {fm.liveUrl ? (
                            <a
                              href={fm.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 hover:text-[var(--accent-cyan)]"
                            >
                              Live
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                          {fm.githubUrl ? (
                            <a
                              href={fm.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 hover:text-[var(--fg)]"
                            >
                              Code
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
