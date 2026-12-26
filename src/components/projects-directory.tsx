"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import type { CaseStudy } from "@/lib/mdx";
import { ARCHIVE_PROJECTS, type ProjectCategory } from "@/data/site";
import { ArchitectureBlueprint } from "@/components/architecture-blueprint";
import { SpotlightCard, EASE_EXPO } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Flutter",
  "Full-Stack",
  "Open Source",
  "AI & Web3",
  "Android",
];

export function ProjectsDirectory({
  caseStudies,
}: {
  caseStudies: CaseStudy[];
}) {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredStudies = useMemo(
    () =>
      caseStudies.filter((p) => {
        const matchCat = category === "All" || p.frontmatter.category === category;
        const matchQuery =
          !q ||
          p.frontmatter.title.toLowerCase().includes(q) ||
          p.frontmatter.summary.toLowerCase().includes(q) ||
          p.frontmatter.stack.some((s) => s.toLowerCase().includes(q));
        return matchCat && matchQuery;
      }),
    [caseStudies, category, q]
  );

  const filteredArchive = useMemo(
    () =>
      ARCHIVE_PROJECTS.filter((p) => {
        const matchCat = category === "All" || p.category === category;
        const matchQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q));
        return matchCat && matchQuery;
      }),
    [category, q]
  );

  return (
    <div className="space-y-14">
      {/* Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "text-[var(--fg)]"
                    : "border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="archive-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[var(--accent-cyan)]/45 bg-[var(--accent-cyan)]/14"
                  />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--fg-muted)]" />
          <input
            id="projects-search"
            name="projects-search"
            aria-label="Filter projects by tech or name"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tech or name…"
            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] pl-10 pr-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
          />
        </div>
      </div>

      {/* Case Studies */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
            Deep Case Studies
          </h2>
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            {filteredStudies.length} shown
          </span>
        </div>

        {filteredStudies.length === 0 ? (
          <p className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 text-center text-sm text-[var(--fg-muted)]">
            No case studies match your filter.
          </p>
        ) : (
          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredStudies.map((project) => {
                const { frontmatter: fm } = project;
                return (
                  <motion.div
                    layout
                    key={project.slug}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: EASE_EXPO }}
                  >
                    <SpotlightCard className="h-full p-5">
                      <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between pb-3 font-mono text-[11px] text-[var(--fg-muted)]">
                          <span className="text-[var(--accent-cyan)]">{fm.category}</span>
                          <span>{fm.year}</span>
                        </div>
                        <ArchitectureBlueprint kind={fm.blueprint} />
                        <h3 className="mt-4 font-display text-xl font-bold text-[var(--fg)]">
                          {fm.title}
                        </h3>
                        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                          {fm.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {fm.stack.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--fg)] hover:text-[var(--accent-cyan)]"
                          >
                            Read Case Study
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                          <div className="flex gap-3 text-xs text-[var(--fg-muted)]">
                            {fm.pubDevUrl ? (
                              <a href={fm.pubDevUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:text-[var(--accent-cyan)]">
                                pub.dev <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : null}
                            {fm.playStoreUrl ? (
                              <a href={fm.playStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:text-[var(--accent-emerald)]">
                                Play Store <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : null}
                            {fm.liveUrl ? (
                              <a href={fm.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:text-[var(--accent-cyan)]">
                                Live <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : null}
                            {fm.githubUrl ? (
                              <a href={fm.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 hover:text-[var(--fg)]">
                                Code <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Secondary Archive */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[var(--fg)]">
            More Builds &amp; Experiments
          </h2>
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            {filteredArchive.length} shown
          </span>
        </div>

        {filteredArchive.length === 0 ? (
          <p className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 text-center text-sm text-[var(--fg-muted)]">
            No archive items match your filter.
          </p>
        ) : (
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredArchive.map((item) => (
                <motion.div
                  layout
                  key={item.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: EASE_EXPO }}
                  className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wide text-[var(--fg-muted)]">
                    <span className="text-[var(--accent-emerald)]">{item.category}</span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[var(--fg)]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--fg-secondary)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-3 border-t border-[var(--border)] pt-3 text-xs font-medium">
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[var(--accent-cyan)] hover:underline"
                      >
                        Live Demo <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : null}
                    {item.githubUrl ? (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[var(--fg-secondary)] hover:text-[var(--fg)]"
                      >
                        Source <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : null}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
