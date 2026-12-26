"use client";

import { ArrowUpRight, GraduationCap, Award, Layers } from "lucide-react";
import {
  STACK_LAYERS,
  EDUCATION,
  CERTIFICATIONS,
} from "@/data/site";
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  WordReveal,
  HairlineRule,
} from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

const LAYER_DOT = {
  cyan: "bg-[var(--accent-cyan)]",
  emerald: "bg-[var(--accent-emerald)]",
  indigo: "bg-[var(--accent-indigo)]",
};

export function StackAndAbout() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--bg-elevated)]/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Stack in Context */}
        <Reveal>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-cyan)]">
            <Layers className="h-3.5 w-3.5" />
            Stack in Context
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
            <WordReveal text="Tools Backed by Real Code" />
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            No laundry list of random logos — every layer below maps directly to
            shipped apps, APIs, and published packages.
          </p>
        </Reveal>

        <HairlineRule className="mt-8" />

        <StaggerContainer
          stagger={0.07}
          className="mt-8 grid gap-5 md:grid-cols-2"
        >
          {STACK_LAYERS.map((layer) => (
            <StaggerItem key={layer.id}>
              <SpotlightCard tilt className="h-full p-6">
                <div className="flex items-center gap-2.5">
                  <span className={cn("h-2.5 w-2.5 rounded-full", LAYER_DOT[layer.accent])} />
                  <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                    {layer.title}
                  </h3>
                </div>
                <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
                  {layer.subtitle}
                </p>
                <div className="mt-5 divide-y divide-[var(--border)]">
                  {layer.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <span className="font-mono text-xs font-semibold text-[var(--fg)]">
                        {item.name}
                      </span>
                      <span className="text-xs text-[var(--fg-muted)] sm:text-right">
                        {item.usage}
                      </span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Education & Verified Certifications */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <div className="flex items-center gap-2 text-[var(--accent-cyan)]">
                <GraduationCap className="h-5 w-5" />
                <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                  Education
                </h3>
              </div>
              <div className="mt-5 space-y-5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--accent-emerald)]">
                        {edu.score}
                      </span>
                      <span className="font-mono text-xs text-[var(--fg-muted)]">
                        {edu.period}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-[var(--fg)]">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-sm text-[var(--fg-secondary)]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--fg-muted)]">
                      {edu.location}
                    </p>
                    {edu.activities.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {edu.activities.map((act) => (
                          <span
                            key={act}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--fg-muted)]"
                          >
                            {act}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <div className="flex items-center gap-2 text-[var(--accent-emerald)]">
                <Award className="h-5 w-5" />
                <h3 className="font-display text-xl font-bold text-[var(--fg)]">
                  Certifications &amp; Recognition
                </h3>
              </div>
              <div className="mt-5 divide-y divide-[var(--border)]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[var(--fg)]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                        {cert.issuer} ·{" "}
                        <span className="font-mono">{cert.category}</span>
                      </p>
                    </div>
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-cyan)] transition-colors hover:border-[var(--accent-cyan)]"
                      >
                        Verify
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
