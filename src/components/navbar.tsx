"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Search, Terminal } from "lucide-react";
import { useCommandPalette } from "@/components/providers";
import { cn } from "@/lib/utils";
import { EASE_EXPO } from "@/components/motion-primitives";

const NAV_ITEMS = [
  { href: "/#work", label: "Work", match: "/projects" },
  { href: "/#lab", label: "Lab", match: "/#lab" },
  { href: "/#experience", label: "Experience", match: "/#experience" },
  { href: "/#about", label: "About", match: "/#about" },
  { href: "/resume", label: "Resume", match: "/resume" },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { toggle } = useCommandPalette();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-40 px-4 pt-3 sm:px-6">
      <motion.nav
        aria-label="Primary Navigation"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_EXPO }}
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300",
          scrolled
            ? "border-[var(--border-strong)] bg-[var(--bg-glass)] shadow-lg shadow-black/5 backdrop-blur-xl"
            : "border-[var(--border)] bg-[var(--bg-glass)]/80 backdrop-blur-md"
        )}
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--fg)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-gradient-to-br from-[var(--accent-cyan)]/20 via-[var(--accent-emerald)]/15 to-[var(--accent-indigo)]/20 font-mono text-xs font-bold text-[var(--accent-cyan)] transition-transform duration-300 group-hover:scale-105">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-[15px]">
            lucky<span className="text-[var(--accent-cyan)]">.tech</span>
          </span>
        </Link>

        {/* Desktop Links with layoutId sliding pill */}
        <div
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.match === "/resume"
                ? pathname === "/resume"
                : item.match === "/projects"
                  ? pathname.startsWith("/projects")
                  : false;
            const showPill = hovered === item.label || (!hovered && isActive);

            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHovered(item.label)}
                className={cn(
                  "relative px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isActive || hovered === item.label
                    ? "text-[var(--fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                )}
              >
                {showPill ? (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-[var(--bg-subtle)]"
                  />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="hidden h-9 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:flex"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5" />
            <span>
              Search<span className="sr-only"> — open command palette</span>
            </span>
            <kbd
              aria-hidden="true"
              className="rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px]"
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Sun className="h-4 w-4 opacity-0" />
            )}
          </button>

          <Link
            href="/#contact"
            className="hidden h-9 items-center rounded-xl bg-[var(--fg)] px-3.5 text-xs font-semibold text-[var(--bg)] transition-transform hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
          >
            Let&apos;s Talk
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[var(--fg)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE_EXPO }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
              >
                All Projects
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  toggle();
                }}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-[var(--accent-cyan)] hover:bg-[var(--bg-subtle)]"
              >
                <Search className="h-4 w-4" />
                Quick Search (⌘K)
              </button>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-1 flex h-10 items-center justify-center rounded-xl bg-[var(--fg)] text-sm font-semibold text-[var(--bg)]"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
