"use client";

import { useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  Sun,
  Moon,
  FileText,
  FolderGit2,
  Home,
  FlaskConical,
  Mail,
} from "lucide-react";
import { useCommandPalette } from "@/components/providers";
import { SITE } from "@/data/site";
import { EASE_EXPO } from "@/components/motion-primitives";

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  action: () => void;
  icon: "home" | "projects" | "resume" | "lab" | "contact" | "copy" | "theme" | "external";
}

export function CommandPalette({
  projects,
}: {
  projects: { slug: string; title: string; category: string }[];
}) {
  const { open, setOpen } = useCommandPalette();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const close = useCallback(() => {
    setQuery("");
    setOpen(false);
  }, [setOpen]);

  const items = useMemo<PaletteItem[]>(() => {
    const go = (href: string) => {
      close();
      router.push(href);
    };
    const ext = (url: string) => {
      close();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      { id: "home", label: "Home", hint: "Overview", group: "Navigate", icon: "home", action: () => go("/") },
      { id: "all-projects", label: "All Projects", hint: "Case studies & archive", group: "Navigate", icon: "projects", action: () => go("/projects") },
      { id: "lab", label: "Live Formatter Lab", hint: "indian_input_formatter", group: "Navigate", icon: "lab", action: () => go("/#lab") },
      { id: "resume", label: "Resume (Print-Ready)", hint: "ATS layout", group: "Navigate", icon: "resume", action: () => go("/resume") },
      { id: "contact", label: "Contact", hint: "Send a message", group: "Navigate", icon: "contact", action: () => go("/#contact") },
      ...projects.map((p) => ({
        id: `case-${p.slug}`,
        label: p.title,
        hint: p.category,
        group: "Case Studies",
        icon: "projects" as const,
        action: () => go(`/projects/${p.slug}`),
      })),
      {
        id: "copy-email",
        label: copied ? "Email Copied!" : "Copy Email Address",
        hint: SITE.email,
        group: "Actions",
        icon: "copy",
        action: () => {
          navigator.clipboard?.writeText(SITE.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            close();
          }, 700);
        },
      },
      {
        id: "toggle-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        hint: "Theme",
        group: "Actions",
        icon: "theme",
        action: () => {
          setTheme(theme === "dark" ? "light" : "dark");
          close();
        },
      },
      { id: "gh", label: "GitHub", hint: "@Lucky-chelani", group: "Links", icon: "external", action: () => ext(SITE.links.github) },
      { id: "li", label: "LinkedIn", hint: "/in/lucky-chelani", group: "Links", icon: "external", action: () => ext(SITE.links.linkedin) },
      { id: "pub", label: "pub.dev Package", hint: "160/160 points", group: "Links", icon: "external", action: () => ext(SITE.links.pubdev) },
      { id: "lc", label: "LeetCode", hint: "@luckychelani950", group: "Links", icon: "external", action: () => ext(SITE.links.leetcode) },
    ];
  }, [projects, router, close, theme, setTheme, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, PaletteItem[]>();
    for (const item of filtered) {
      map.set(item.group, [...(map.get(item.group) ?? []), item]);
    }
    return Array.from(map.entries());
  }, [filtered]);

  function renderIcon(icon: PaletteItem["icon"]) {
    switch (icon) {
      case "home":
        return <Home className="h-4 w-4" />;
      case "projects":
        return <FolderGit2 className="h-4 w-4" />;
      case "resume":
        return <FileText className="h-4 w-4" />;
      case "lab":
        return <FlaskConical className="h-4 w-4" />;
      case "contact":
        return <Mail className="h-4 w-4" />;
      case "copy":
        return copied ? <Check className="h-4 w-4 text-[var(--accent-emerald)]" /> : <Copy className="h-4 w-4" />;
      case "theme":
        return theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />;
      case "external":
        return <ArrowUpRight className="h-4 w-4" />;
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={close}
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--fg-muted)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, page, or action…"
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[var(--fg-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                grouped.map(([group, groupItems]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--fg-muted)]">
                      {group}
                    </div>
                    {groupItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[var(--fg-muted)]">{renderIcon(item.icon)}</span>
                          <span className="font-medium">{item.label}</span>
                        </span>
                        <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                          {item.hint}
                        </span>
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
