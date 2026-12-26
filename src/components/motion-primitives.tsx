"use client";

import {
  useRef,
  useEffect,
  useState,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useVelocity,
  useTransform,
  useAnimationFrame,
  useInView,
  animate,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Calibrated physical easing & spring tokens.
 * Tightly damped (no mushy rubber bounce) for a machined, real-world feel.
 */
export const EASE_EXPO = [0.19, 1, 0.22, 1] as const;
export const SPRING_SNAPPY = { stiffness: 420, damping: 36, mass: 0.7 } as const;
export const SPRING_TACTILE = { stiffness: 280, damping: 28, mass: 0.85 } as const;

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="no-print fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[var(--accent-cyan)]"
      style={{ scaleX }}
    />
  );
}

/**
 * Precision right-edge vernier scroll ruler (desktop only).
 * Shows real reading progress with calm section ticks.
 */
const RULER_SECTIONS = [
  { id: "home", label: "00" },
  { id: "work", label: "01" },
  { id: "lab", label: "02" },
  { id: "experience", label: "03" },
  { id: "about", label: "04" },
  { id: "contact", label: "05" },
];

export function ScrollRuler() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 32 });
  const indicatorY = useTransform(smooth, [0, 1], [0, 120]);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.42;
      let current = RULER_SECTIONS[0].id;
      for (const { id } of RULER_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = RULER_SECTIONS[RULER_SECTIONS.length - 1].id;
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="no-print fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
    >
      <div className="relative flex h-[128px] w-7 flex-col justify-between py-1">
        <div className="absolute top-1 bottom-1 right-1 w-px bg-[var(--border)]" />
        <motion.div
          style={{ y: indicatorY }}
          className="absolute top-0 right-[2px] h-2.5 w-[5px] rounded-full bg-[var(--accent-cyan)]"
        />
        {RULER_SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              tabIndex={-1}
              className="group flex items-center justify-end gap-1.5 pr-3 font-mono text-[9px] transition-colors"
            >
              <span
                className={cn(
                  "transition-opacity duration-200",
                  isActive
                    ? "text-[var(--fg)] opacity-100"
                    : "text-[var(--fg-muted)] opacity-0 group-hover:opacity-100"
                )}
              >
                {s.label}
              </span>
              <span
                className={cn(
                  "block h-px transition-all duration-200",
                  isActive
                    ? "w-3 bg-[var(--accent-cyan)]"
                    : "w-1.5 bg-[var(--border-strong)] group-hover:w-2.5"
                )}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}

/**
 * Horizontal drafted hairline rule that physically draws left-to-right on scroll.
 */
export function HairlineRule({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, ease: EASE_EXPO }}
      className={cn("h-px w-full origin-left bg-[var(--border)]", className)}
    />
  );
}

/**
 * Crisp Swiss masked word reveal for headings.
 */
export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.24em]", className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.62,
              delay: delay + idx * 0.045,
              ease: EASE_EXPO,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
  stagger = 0.065,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tactile anodized card with damped micro-3D tilt & realistic overhead specular sheen.
 * (No neon blur puddles — catches studio light like a physical brushed card.)
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "var(--sheen)",
  tilt = false,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, SPRING_TACTILE);
  const ry = useSpring(rawRy, SPRING_TACTILE);

  function handleMouseMove(e: ReactMouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px * 100);
    mouseY.set(py * 100);
    if (tilt) {
      rawRx.set(-(py - 0.5) * 3.8);
      rawRy.set((px - 0.5) * 3.8);
    }
  }

  function handleMouseLeave() {
    rawRx.set(0);
    rawRy.set(0);
  }

  const sheen = useMotionTemplate`radial-gradient(460px circle at ${mouseX}% ${mouseY}%, ${spotlightColor}, transparent 62%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt
          ? { rotateX: rx, rotateY: ry, transformPerspective: 1100 }
          : undefined
      }
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors duration-300 hover:border-[var(--border-strong)]",
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: sheen }}
      />
      {/* Top specular machined edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Scroll-velocity flywheel marquee — physically accelerates & tilts slightly
 * with your scroll inertia, then settles smoothly back to base speed.
 */
export function VelocityMarquee({
  items,
  baseVelocity = -18,
  dotColor = "bg-[var(--accent-cyan)]",
}: {
  items: string[];
  baseVelocity?: number;
  dotColor?: string;
}) {
  const baseX = useMotionValue(0);
  const pausedRef = useRef(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 4.5], {
    clamp: false,
  });
  const skew = useTransform(smoothVelocity, [-1200, 1200], [-3, 3]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (pausedRef.current) return;
    const dt = Math.min(delta, 50) / 1000;
    const dir = baseVelocity < 0 ? -1 : 1;
    const speedBoost = Math.abs(velocityFactor.get()) * 14 * dir;
    let moveBy = (baseVelocity + speedBoost) * dt;
    // gentle scale to % of duplicated width
    moveBy = moveBy * 0.14;
    baseX.set(baseX.get() + moveBy);
  });

  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <motion.div style={{ x, skewX: skew }} className="flex w-max items-center will-change-transform">
        {track.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="mx-1.5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 font-mono text-xs whitespace-nowrap text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          >
            <span className={cn("h-1.5 w-1.5 rounded-full opacity-80", dotColor)} />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function wrap(min: number, max: number, v: number): number {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

export function MagneticWrap({
  children,
  className,
  strength = 0.18,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_SNAPPY);
  const springY = useSpring(y, SPRING_SNAPPY);

  function onMove(e: ReactMouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.97 }}
      style={{ x: springX, y: springY }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(
    decimals > 0 ? target.toFixed(decimals) : String(target)
  );

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.15,
      ease: EASE_EXPO,
      onUpdate: (latest) => {
        setDisplay(decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest)));
      },
    });
    return () => controls.stop();
  }, [isInView, target, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
