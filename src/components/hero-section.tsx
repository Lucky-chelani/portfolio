"use client";

import { useRef, useState, useEffect, type MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import { SITE } from "@/data/site";
import {
  EASE_EXPO,
  SPRING_TACTILE,
  MagneticWrap,
  HairlineRule,
} from "@/components/motion-primitives";

const ROLE_PHRASES = [
  "Flutter applications",
  "160/160 pub.dev tools",
  "real-time mobile systems",
  "full-stack web products",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Physical scroll-scrubbed exit: portrait settles down & gently scales back
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.955]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.5]);

  const [phraseIndex, setPhraseIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROLE_PHRASES.length);
    }, 3100);
    return () => clearInterval(id);
  }, []);

  // Subtle physical card tilt on desktop pointer
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, SPRING_TACTILE);
  const rotateY = useSpring(tiltY, SPRING_TACTILE);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(25);

  function handleTilt(e: ReactMouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set(-(py - 0.5) * 6.5);
    tiltY.set((px - 0.5) * 6.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
    glareX.set(50);
    glareY.set(25);
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-x-clip pt-24 pb-12 sm:pt-32 sm:pb-20"
    >
      {/* Calm architectural drafting grid + single restrained studio top-light */}
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_78%_64%_at_50%_18%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[var(--studio-glow)] blur-[90px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Copy */}
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="lg:col-span-7">
          {/* Calm availability line — not a glowing pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]"
          >
            <span className="inline-flex items-center gap-2 text-[var(--fg-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]" />
              Available · 2027 SDE &amp; Flutter
            </span>
            <span className="text-[var(--border-strong)]">/</span>
            <span>Bhopal, IN · 23.26°N 77.41°E</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE_EXPO }}
              className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--fg-muted)]"
            >
              Lucky Chelani — Mobile Engineering Lead
            </motion.p>
          </div>

          <h1 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--fg)]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.72, delay: 0.1, ease: EASE_EXPO }}
                className="block"
              >
                Building production
              </motion.span>
            </span>

            {/* Mechanical vertical odometer slot — zero clipping, zero blank gap */}
            <span className="relative mt-0.5 block h-[1.18em] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={ROLE_PHRASES[phraseIndex]}
                  initial={{ y: "92%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-92%", opacity: 0 }}
                  transition={{ duration: 0.52, ease: EASE_EXPO }}
                  className="accent-underline block whitespace-nowrap text-[clamp(1.5rem,3.4vw,2.9rem)] leading-[1.18] text-[var(--accent-cyan)]"
                >
                  {ROLE_PHRASES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.72, delay: 0.18, ease: EASE_EXPO }}
                className="block text-[var(--fg-secondary)] sm:whitespace-nowrap"
              >
                from first commit to store.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: EASE_EXPO }}
            className="mt-6 max-w-xl text-[15px] leading-[1.68] text-[var(--fg-muted)] sm:text-[17px]"
          >
            Team Lead &amp; Flutter Developer at{" "}
            <strong className="font-semibold text-[var(--fg)]">Vet Axis</strong>, Flutter
            Intern at <strong className="font-semibold text-[var(--fg)]">2xCabs</strong>,
            2× hackathon winner, and publisher of{" "}
            <span className="font-mono text-[0.9em] text-[var(--fg)]">
              indian_input_formatter
            </span>{" "}
            (160/160 pub points).
          </motion.p>

          {/* Clean Tactile Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE_EXPO }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <MagneticWrap>
              <Link
                href="/#work"
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--fg)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                Selected Work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticWrap>

            <MagneticWrap>
              <Link
                href="/resume"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-cyan)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent-cyan)]" />
                Resume
              </Link>
            </MagneticWrap>

            <Link
              href="/#lab"
              className="group inline-flex h-11 items-center gap-1.5 px-3 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
              Formatter Lab
              <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
            </Link>
          </motion.div>

          <HairlineRule className="mt-8" />

          {/* Clean Proof Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="mt-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--fg-muted)]">
              {[
                { label: "GitHub", href: SITE.links.github },
                { label: "LinkedIn", href: SITE.links.linkedin },
                { label: "pub.dev", href: SITE.links.pubdev },
                { label: "LeetCode", href: SITE.links.leetcode },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono transition-colors hover:text-[var(--fg)]"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3 opacity-55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cyan)]" />
                </a>
              ))}
            </div>
            <span className="hidden font-mono text-[10px] tracking-widest text-[var(--fg-muted)] sm:inline">
              FIG 01 — PORTRAIT
            </span>
          </motion.div>
        </motion.div>

        {/* Right Editorial Portrait Plate (anchored metadata — no bobbing stickers!) */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EASE_EXPO }}
          className="relative mx-auto w-full max-w-[350px] lg:col-span-5 lg:max-w-[385px]"
        >
          <div
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
            style={{ perspective: 1100 }}
            className="relative rounded-[1.5rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2 shadow-2xl shadow-black/25"
          >
            {/* Subtle corner registration marks (drafting aesthetic) */}
            <span aria-hidden="true" className="absolute -top-2 -left-2 font-mono text-[10px] text-[var(--fg-muted)]">+</span>
            <span aria-hidden="true" className="absolute -top-2 -right-2 font-mono text-[10px] text-[var(--fg-muted)]">+</span>
            <span aria-hidden="true" className="absolute -bottom-2 -left-2 font-mono text-[10px] text-[var(--fg-muted)]">+</span>
            <span aria-hidden="true" className="absolute -bottom-2 -right-2 font-mono text-[10px] text-[var(--fg-muted)]">+</span>

            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1.1rem] bg-[var(--bg-subtle)]"
            >
              <Image
                src="/images/lucky-portrait.jpg"
                alt="Portrait of Lucky Chelani, Flutter Developer and Mobile Engineering Lead"
                fill
                priority
                sizes="(max-width: 1024px) 350px, 385px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              {/* Soft studio vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080a0f]/80 via-[#080a0f]/25 to-transparent"
              />
              {/* Real caption plate anchored inside */}
              <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between text-white">
                <div>
                  <p className="font-display text-sm font-semibold leading-tight">
                    Lucky Chelani
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-300">
                    B.Tech CSBS · RGPV &apos;27
                  </p>
                </div>
                <span className="font-mono text-[10px] text-emerald-300">
                  ● 160/160 pub.dev
                </span>
              </div>
            </motion.div>

            {/* Anchored 3-column metadata strip below portrait */}
            <div className="mt-2 grid grid-cols-3 divide-x divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 py-2 text-center font-mono">
              <div>
                <p className="text-[11px] font-semibold text-[var(--fg)]">2 Apps</p>
                <p className="text-[9px] text-[var(--fg-muted)]">Play Store</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[var(--fg)]">2× Win</p>
                <p className="text-[9px] text-[var(--fg-muted)]">Hackathons</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[var(--fg)]">14 Devs</p>
                <p className="text-[9px] text-[var(--fg-muted)]">Team Led</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
