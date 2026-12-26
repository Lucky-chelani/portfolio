"use client";

import { IMPACT_STATS, MARQUEE_ROW_1, MARQUEE_ROW_2 } from "@/data/site";
import {
  CountUp,
  StaggerContainer,
  StaggerItem,
  VelocityMarquee,
} from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

const ACCENT_TEXT = {
  cyan: "text-[var(--accent-cyan)]",
  emerald: "text-[var(--accent-emerald)]",
  indigo: "text-[var(--accent-indigo)]",
};

export function ImpactAndMarquee() {
  return (
    <section className="relative border-y border-[var(--border)] bg-[var(--bg-elevated)]/45 py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <StaggerContainer
          stagger={0.07}
          className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-5"
        >
          {IMPACT_STATS.map((stat, idx) => (
            <StaggerItem key={stat.label}>
              <div className="group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-5">
                <span className="absolute top-3.5 right-4 font-mono text-[10px] text-[var(--fg-muted)] opacity-60">
                  0{idx + 1}
                </span>
                <p
                  className={cn(
                    "font-display text-3xl font-bold tracking-tight sm:text-4xl",
                    ACCENT_TEXT[stat.accent]
                  )}
                >
                  <CountUp
                    target={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[var(--fg)]">
                  {stat.label}
                </p>
                <p className="mt-0.5 break-words font-mono text-[10px] leading-snug text-[var(--fg-muted)] sm:text-[11px]">
                  {stat.sublabel}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Real scroll-velocity flywheel marquee (accelerates & skews gently with scroll inertia) */}
      <div className="mt-10 space-y-2.5">
        <VelocityMarquee
          items={MARQUEE_ROW_1}
          baseVelocity={-16}
          dotColor="bg-[var(--accent-cyan)]"
        />
        <VelocityMarquee
          items={MARQUEE_ROW_2}
          baseVelocity={14}
          dotColor="bg-[var(--accent-emerald)]"
        />
      </div>
    </section>
  );
}
