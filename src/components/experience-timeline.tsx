"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Briefcase, Award, Users, GitPullRequest } from "lucide-react";
import { EXPERIENCE, type ExperienceItem } from "@/data/site";
import { Reveal, EASE_EXPO, WordReveal } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

type FilterKey = "all" | ExperienceItem["type"];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "work", label: "Engineering" },
  { key: "award", label: "Wins" },
  { key: "leadership", label: "Leadership" },
  { key: "opensource", label: "Open Source" },
];

function getTypeMeta(type: ExperienceItem["type"]) {
  switch (type) {
    case "work":
      return {
        label: "Engineering",
        icon: Briefcase,
        color: "text-[var(--accent-cyan)] border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/10",
        dot: "bg-[var(--accent-cyan)]",
      };
    case "award":
      return {
        label: "Hackathon Win",
        icon: Award,
        color: "text-[var(--accent-emerald)] border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald)]/10",
        dot: "bg-[var(--accent-emerald)]",
      };
    case "leadership":
      return {
        label: "Leadership",
        icon: Users,
        color: "text-[var(--accent-indigo)] border-[var(--accent-indigo)]/40 bg-[var(--accent-indigo)]/10",
        dot: "bg-[var(--accent-indigo)]",
      };
    case "opensource":
      return {
        label: "Open Source",
        icon: GitPullRequest,
        color: "text-[var(--accent-emerald)] border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald)]/10",
        dot: "bg-[var(--accent-emerald)]",
      };
  }
}

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 30%"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const visibleItems =
    filter === "all" ? EXPERIENCE : EXPERIENCE.filter((e) => e.type === filter);

  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-indigo)]">
            Journey · 2024 → 2026
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
            <WordReveal text="Experience & Milestones" />
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            From open-source PRs and back-to-back hackathon wins to leading a 14-member
            dev team and shipping production Flutter apps.
          </p>
        </Reveal>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "text-[var(--fg)]"
                    : "border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="exp-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[var(--accent-indigo)]/45 bg-[var(--accent-indigo)]/15"
                  />
                ) : null}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scroll-Drawn Spine Timeline */}
        <div ref={listRef} className="relative mt-10 pl-8 sm:pl-12">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-[var(--border)] sm:left-4"
          />
          {/* Animated gradient rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute top-2 bottom-2 left-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-[var(--accent-cyan)] via-[var(--accent-emerald)] to-[var(--accent-indigo)] sm:left-4"
          />

          <motion.div layout className="space-y-6">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, idx) => {
                const meta = getTypeMeta(item.type);
                const Icon = meta.icon;
                return (
                  <motion.article
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.04, 0.2),
                      ease: EASE_EXPO,
                    }}
                    className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6"
                  >
                    {/* Precision drafted timeline node */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.4, opacity: 0.3 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.35, ease: EASE_EXPO }}
                      className={cn(
                        "absolute top-7 -left-[25px] flex h-3 w-3 items-center justify-center rounded-full ring-4 ring-[var(--bg)] sm:-left-[36px]",
                        meta.dot
                      )}
                    />

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                              meta.color
                            )}
                          >
                            <Icon className="h-3 w-3" />
                            {meta.label}
                          </span>
                          {item.current ? (
                            <span className="rounded-full bg-[var(--accent-emerald)]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-emerald)]">
                              Current
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--fg)]">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-[var(--fg-secondary)]">
                          {item.organization}
                        </p>
                      </div>

                      <div className="shrink-0 font-mono text-xs text-[var(--fg-muted)] sm:text-right">
                        <p className="font-medium text-[var(--fg)]">{item.period}</p>
                        <p className="mt-0.5">{item.location}</p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {item.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-sm text-[var(--fg-secondary)]">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
