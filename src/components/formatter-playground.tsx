"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  ArrowUpRight,
  X,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  FORMATTER_SPECS,
  formatIndianValue,
  validateIndianValue,
  type FormatterId,
} from "@/lib/indian-formatters";
import { SITE } from "@/data/site";
import { Reveal, EASE_EXPO, WordReveal } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

export function FormatterPlayground() {
  const [activeId, setActiveId] = useState<FormatterId>("aadhaar");
  const [rawValue, setRawValue] = useState(
    formatIndianValue("aadhaar", FORMATTER_SPECS[0].validSample)
  );
  const [copied, setCopied] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const spec = useMemo(
    () => FORMATTER_SPECS.find((s) => s.id === activeId) ?? FORMATTER_SPECS[0],
    [activeId]
  );

  const validation = useMemo(
    () => validateIndianValue(activeId, rawValue),
    [activeId, rawValue]
  );

  function selectTab(id: FormatterId) {
    setActiveId(id);
    const next = FORMATTER_SPECS.find((s) => s.id === id)!;
    setRawValue(formatIndianValue(id, next.validSample));
  }

  function handleChange(value: string) {
    setRawValue(formatIndianValue(activeId, value));
  }

  function handleCopy() {
    navigator.clipboard?.writeText(rawValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }

  function applySample(value: string, expectInvalid = false) {
    setRawValue(formatIndianValue(activeId, value));
    if (expectInvalid) setShakeKey((k) => k + 1);
  }

  const maxLen =
    activeId === "aadhaar"
      ? 12
      : activeId === "gstin"
        ? 15
        : activeId === "pan"
          ? 10
          : activeId === "ifsc"
            ? 11
            : activeId === "phone"
              ? 10
              : activeId === "pincode"
                ? 6
                : 0;
  const currentLen =
    activeId === "aadhaar" || activeId === "pincode"
      ? rawValue.replace(/\D/g, "").length
      : activeId === "phone"
        ? rawValue.replace(/\D/g, "").replace(/^91/, "").length
        : rawValue.length;
  const progress = maxLen > 0 ? Math.min(currentLen / maxLen, 1) : 0;

  return (
    <section
      id="lab"
      className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--bg-subtle)]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-emerald)]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Engineering Lab
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
              <WordReveal text="Try indian_input_formatter Live" />
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              A faithful TypeScript mirror of my zero-dependency Flutter package (
              <span className="font-semibold text-[var(--accent-emerald)]">
                160/160 pub points
              </span>
              ). Type any value or flip between valid/invalid samples — Aadhaar runs the
              real Verhoeff dihedral table and GSTIN runs Luhn Mod-36.
            </p>
          </div>
          <a
            href={SITE.links.pubdev}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-[var(--accent-cyan)]/18"
          >
            View on pub.dev
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl shadow-black/15">
            {/* Tab Bar with layoutId pill */}
            <div className="overflow-x-auto border-b border-[var(--border)] p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex min-w-max items-center gap-1.5">
                {FORMATTER_SPECS.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={cn(
                        "relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors",
                        isActive
                          ? "text-[var(--fg)]"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="formatter-tab"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          className="absolute inset-0 rounded-xl border border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/12"
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Body */}
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <label
                      htmlFor="formatter-input"
                      className="font-mono text-xs font-medium text-[var(--fg-muted)]"
                    >
                      {spec.dartClass}
                    </label>
                    <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                      Pattern: <span className="text-[var(--fg)]">{spec.pattern}</span>
                    </span>
                  </div>

                  <motion.div
                    key={shakeKey}
                    animate={
                      shakeKey > 0 && validation.status === "invalid"
                        ? { x: [0, -7, 6, -4, 3, -1, 0] }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.36, ease: "easeOut" }}
                    className="relative mt-2.5 flex items-center"
                  >
                    <input
                      id="formatter-input"
                      name="formatter-input"
                      type="text"
                      inputMode={spec.inputMode}
                      value={rawValue}
                      onChange={(e) => handleChange(e.target.value)}
                      placeholder={spec.placeholder}
                      spellCheck={false}
                      autoComplete="off"
                      className={cn(
                        "h-14 w-full rounded-2xl border bg-[var(--bg-subtle)] px-4 pr-24 font-mono text-lg font-medium tracking-wider text-[var(--fg)] transition-colors focus:outline-none sm:text-xl",
                        validation.status === "valid"
                          ? "border-[var(--accent-emerald)]/60 focus:border-[var(--accent-emerald)]"
                          : validation.status === "invalid"
                            ? "border-rose-500/60 focus:border-rose-500"
                            : "border-[var(--border-strong)] focus:border-[var(--accent-cyan)]"
                      )}
                    />
                    <div className="absolute right-2 flex items-center gap-1">
                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        type="button"
                        onClick={handleCopy}
                        aria-label="Copy formatted value"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copied ? (
                            <motion.span
                              key="check"
                              initial={{ opacity: 0, scale: 0.65, filter: "blur(3px)" }}
                              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                              exit={{ opacity: 0, scale: 0.65 }}
                              transition={{ duration: 0.16 }}
                            >
                              <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ opacity: 0, scale: 0.75 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.75 }}
                              transition={{ duration: 0.14 }}
                            >
                              <Copy className="h-4 w-4" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        type="button"
                        onClick={() => setRawValue("")}
                        aria-label="Clear input"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                      >
                        <X className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Precision character progress track */}
                  {maxLen > 0 ? (
                    <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
                      <motion.div
                        animate={{ scaleX: progress }}
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className={cn(
                          "h-full origin-left",
                          validation.status === "valid"
                            ? "bg-[var(--accent-emerald)]"
                            : validation.status === "invalid"
                              ? "bg-rose-500"
                              : "bg-[var(--accent-cyan)]"
                        )}
                      />
                    </div>
                  ) : null}
                </div>

                {/* Live Validation Status */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeId}-${validation.status}-${validation.message}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EXPO }}
                    className={cn(
                      "flex items-start gap-3 rounded-2xl border p-4",
                      validation.status === "valid"
                        ? "border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]"
                        : validation.status === "invalid"
                          ? "border-rose-500/35 bg-rose-500/10 text-rose-400"
                          : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)]"
                    )}
                  >
                    {validation.status === "valid" ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                    ) : validation.status === "invalid" ? (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    ) : (
                      <Terminal className="mt-0.5 h-5 w-5 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{validation.message}</p>
                      {validation.detail ? (
                        <p className="mt-0.5 font-mono text-xs opacity-90">
                          {validation.detail}
                        </p>
                      ) : null}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Quick Sample Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                    Samples:
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => applySample(spec.validSample, false)}
                    className="rounded-full border border-[var(--accent-emerald)]/35 bg-[var(--accent-emerald)]/10 px-3 py-1 font-mono text-xs font-medium text-[var(--accent-emerald)] transition-colors hover:bg-[var(--accent-emerald)]/20"
                  >
                    Valid ({spec.validSample})
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => applySample(spec.invalidSample, true)}
                    className="rounded-full border border-rose-500/35 bg-rose-500/10 px-3 py-1 font-mono text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/20"
                  >
                    Invalid ({spec.invalidSample})
                  </motion.button>
                </div>
              </div>

              {/* Right Explanation & Dart Snippet */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-5 lg:col-span-5">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    Under the Hood
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {spec.description}
                  </p>
                  <p className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs text-[var(--fg-muted)]">
                    {spec.algorithmNote}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between pb-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--fg-muted)]">
                    <span>Flutter Drop-In Usage</span>
                    <span>dart</span>
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[#060a13] p-4 font-mono text-xs leading-relaxed text-sky-300">
                    <code>{`IndianTextFormField.${activeId === "currency" ? "currency" : activeId}(\n  label: '${spec.label}',\n)`}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
