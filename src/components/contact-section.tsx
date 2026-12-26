"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Copy, Check, Mail, AlertCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { Reveal, EASE_EXPO, WordReveal, HairlineRule } from "@/components/motion-primitives";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "ready" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (name.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setStatus("error");
      setFeedback("Please write at least 10 characters.");
      return;
    }

    setStatus("ready");
    setFeedback(
      "Draft ready! Click \"Open in Mail\" below (or copy my email) to send it straight to my inbox."
    );
    window.location.href = mailtoHref;
  }

  function copyEmail() {
    navigator.clipboard?.writeText(SITE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-emerald)]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
            <WordReveal text="Let's build something solid." />
          </h2>
          <HairlineRule className="mt-5" />
          <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            Hiring for a Flutter or SDE role (2027 grad), need a mobile app shipped
            cleanly, or want to collaborate on open source? Drop a note — I reply fast.
          </p>

          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={copyEmail}
              className="flex w-full items-center justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 text-left transition-colors hover:border-[var(--accent-cyan)]"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-cyan)]/12 text-[var(--accent-cyan)]">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] tracking-widest uppercase text-[var(--fg-muted)]">
                    Direct Email
                  </span>
                  <span className="font-mono text-sm font-medium text-[var(--fg)]">
                    {SITE.email}
                  </span>
                </span>
              </span>
              {copied ? (
                <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--fg-muted)]" />
              )}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-xl shadow-black/10 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[var(--fg-muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] transition-colors focus:border-[var(--accent-cyan)] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-[var(--fg-muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] transition-colors focus:border-[var(--accent-cyan)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-[var(--fg-muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or idea…"
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] transition-colors focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </div>

            <AnimatePresence mode="wait">
              {status !== "idle" ? (
                <motion.div
                  key={status}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_EXPO }}
                  className={`mt-4 flex flex-col gap-2 rounded-xl border p-3.5 text-sm sm:flex-row sm:items-center sm:justify-between ${
                    status === "ready"
                      ? "border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-400"
                  }`}
                >
                  <span className="flex items-start gap-2">
                    {status === "error" ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{feedback}</span>
                  </span>
                  {status === "ready" ? (
                    <a
                      href={mailtoHref}
                      className="shrink-0 rounded-lg bg-[var(--accent-emerald)] px-3 py-1.5 text-xs font-semibold text-[#060a13]"
                    >
                      Open in Mail
                    </a>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--fg)] px-6 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Compose Message
            </motion.button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
