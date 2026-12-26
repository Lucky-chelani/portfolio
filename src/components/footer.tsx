"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { SITE } from "@/data/site";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const socials = [
    { label: "GitHub", href: SITE.links.github },
    { label: "LinkedIn", href: SITE.links.linkedin },
    { label: "pub.dev", href: SITE.links.pubdev },
    { label: "LeetCode", href: SITE.links.leetcode },
    { label: "X", href: SITE.links.x },
  ];

  return (
    <footer className="no-print border-t border-[var(--border)] bg-[var(--bg-elevated)]/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-display text-lg font-semibold text-[var(--fg)]">
              <span>{SITE.name}</span>
              <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--fg-muted)]">
              {SITE.role}. Shipping reliable Flutter apps, real-time systems, and
              clean open-source libraries.
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              {SITE.location}
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--fg-muted)]">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-[var(--fg-secondary)]">
              <li>
                <Link href="/#work" className="hover:text-[var(--accent-cyan)] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[var(--accent-cyan)] transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/#lab" className="hover:text-[var(--accent-cyan)] transition-colors">
                  Formatter Lab
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-[var(--accent-cyan)] transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-[var(--accent-cyan)] transition-colors">
                  Resume
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[var(--accent-cyan)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--fg-muted)]">
              Connect
            </p>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[var(--accent-cyan)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                  <span>Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--fg-muted)]" />
                  <span>{SITE.email}</span>
                </>
              )}
            </button>
            <div className="flex flex-wrap gap-x-3.5 gap-y-2 pt-1 lg:flex-nowrap">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-0.5 text-[13px] whitespace-nowrap text-[var(--fg-secondary)] transition-colors hover:text-[var(--accent-cyan)]"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Built with Next.js, Tailwind v4 &amp; Framer Motion.</p>
          <p className="font-mono">luckychelani.tech</p>
        </div>
      </div>
    </footer>
  );
}
