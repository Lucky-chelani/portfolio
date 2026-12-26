"use client";

import Link from "next/link";
import { Printer, ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  SITE,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
} from "@/data/site";

const RESUME_PROJECTS = [
  {
    name: "Vet Axis — Veterinary Management Platform",
    stack: "Flutter, Go, REST APIs, PostgreSQL, AWS",
    points: [
      "Built Flutter mobile workflows for auth, prescriptions, drug inventory, billing, staff ops, and field-task management.",
      "Integrated REST APIs with backend services and coordinated delivery as Team Lead.",
    ],
    link: SITE.links.vetAxisPlayStore,
    linkLabel: "Play Store",
  },
  {
    name: "Veerangana — Women Safety Application",
    stack: "Flutter, Firebase, Google Maps, SMS/Audio APIs",
    points: [
      "Developed emergency Panic Mode, silent SOS live-location SMS, helpline dialing, and evidence recording.",
      "Winner of Fibohack 1.0; rebuilt from Kotlin into a Play Store-shipped Flutter app.",
    ],
    link: SITE.links.veeranganaPlayStore,
    linkLabel: "Play Store",
  },
  {
    name: "indian_input_formatter — Open-Source Flutter Package",
    stack: "Dart 3, Flutter, Zero-Dependencies, WASM",
    points: [
      "Published cursor-safe formatters & validators for Aadhaar (Verhoeff), PAN, GSTIN (Luhn Mod-36), IFSC, UPI, +91 phone, PIN, and INR.",
      "Achieved 160/160 pub points on pub.dev under verified publisher luckychelani.tech.",
    ],
    link: SITE.links.pubdev,
    linkLabel: "pub.dev",
  },
  {
    name: "TNP-RGPV Application",
    stack: "Flutter, Golang, Firebase, REST APIs",
    points: [
      "Led a 14-member team building a centralized campus placement platform with dashboards, notifications, and recruiter workflows.",
    ],
  },
];

export function ResumeView() {
  const workItems = EXPERIENCE.filter((e) => e.type === "work");
  const awardItems = EXPERIENCE.filter((e) => e.type === "award");

  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-6">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--fg)] px-4 text-sm font-semibold text-[var(--bg)] transition-transform hover:scale-[1.02]"
        >
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </button>
      </div>

      <article className="print-sheet rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-xl sm:p-10">
        {/* Header */}
        <header className="border-b border-[var(--border)] pb-5">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            {SITE.name}
          </h1>
          <p className="mt-1 text-base font-medium text-[var(--accent-cyan)] print:text-slate-700">
            Flutter Developer | Mobile Application Development
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[var(--fg-muted)]">
            <a href={`mailto:${SITE.email}`} className="hover:underline">
              {SITE.email}
            </a>
            <span>{SITE.location}</span>
            <a href={SITE.url} className="hover:underline">
              luckychelani.tech
            </a>
            <a href={SITE.links.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
              GitHub
            </a>
            <a href={SITE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
              LinkedIn
            </a>
            <a href={SITE.links.pubdev} target="_blank" rel="noopener noreferrer" className="hover:underline">
              pub.dev
            </a>
            <a href={SITE.links.leetcode} target="_blank" rel="noopener noreferrer" className="hover:underline">
              LeetCode
            </a>
          </div>
        </header>

        {/* Experience */}
        <section className="mt-6">
          <h2 className="border-b border-[var(--border)] pb-1.5 font-mono text-xs font-bold tracking-[0.16em] uppercase text-[var(--fg)]">
            Experience
          </h2>
          <div className="mt-4 space-y-4">
            {workItems.map((item) => (
              <div key={item.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--fg)]">
                    {item.role} — <span className="font-medium text-[var(--fg-secondary)]">{item.organization}</span>
                  </h3>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    {item.period} · {item.location}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[var(--fg-secondary)]">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6">
          <h2 className="border-b border-[var(--border)] pb-1.5 font-mono text-xs font-bold tracking-[0.16em] uppercase text-[var(--fg)]">
            Selected Projects
          </h2>
          <div className="mt-4 space-y-4">
            {RESUME_PROJECTS.map((proj) => (
              <div key={proj.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--fg)]">{proj.name}</h3>
                  {proj.link ? (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-xs text-[var(--accent-cyan)] hover:underline print:text-slate-700"
                    >
                      {proj.linkLabel} <ArrowUpRight className="no-print h-3 w-3" />
                    </a>
                  ) : null}
                </div>
                <p className="font-mono text-[11px] text-[var(--fg-muted)]">{proj.stack}</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[var(--fg-secondary)]">
                  {proj.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-6">
          <h2 className="border-b border-[var(--border)] pb-1.5 font-mono text-xs font-bold tracking-[0.16em] uppercase text-[var(--fg)]">
            Technical Skills
          </h2>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-[var(--fg)]">Mobile Development</dt>
              <dd className="text-[var(--fg-secondary)]">Flutter, Dart, Riverpod, BLoC, Provider, GoRouter, Kotlin, Jetpack Compose</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--fg)]">Backend &amp; APIs</dt>
              <dd className="text-[var(--fg-secondary)]">Go, Node.js, Express 5, Socket.IO, REST APIs, Firebase, PostgreSQL, MongoDB</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--fg)]">Web &amp; Architecture</dt>
              <dd className="text-[var(--fg-secondary)]">React 19, Next.js, TypeScript, Tailwind CSS, MVVM, Clean Architecture</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--fg)]">Foundations &amp; Tools</dt>
              <dd className="text-[var(--fg-secondary)]">DSA, OOP, DBMS, OS, Computer Networks, SQL, Git, Postman, AWS</dd>
            </div>
          </dl>
        </section>

        {/* Achievements & Certs */}
        <section className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="border-b border-[var(--border)] pb-1.5 font-mono text-xs font-bold tracking-[0.16em] uppercase text-[var(--fg)]">
              Achievements
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--fg-secondary)]">
              {awardItems.map((a) => (
                <li key={a.id}>
                  <strong className="text-[var(--fg)]">{a.role}</strong> ({a.period}) — {a.summary}
                </li>
              ))}
              <li>
                Published <strong className="font-mono text-[var(--fg)]">indian_input_formatter</strong> on pub.dev (160/160 pub points).
              </li>
            </ul>
          </div>
          <div>
            <h2 className="border-b border-[var(--border)] pb-1.5 font-mono text-xs font-bold tracking-[0.16em] uppercase text-[var(--fg)]">
              Education &amp; Certifications
            </h2>
            <p className="mt-3 text-sm font-bold text-[var(--fg)]">
              {EDUCATION[0].degree}
            </p>
            <p className="text-sm text-[var(--fg-secondary)]">
              {EDUCATION[0].institution} ·{" "}
              <span className="whitespace-nowrap">{EDUCATION[0].period}</span> ·{" "}
              <strong>{EDUCATION[0].score}</strong>
            </p>
            <ul className="mt-2 space-y-1 text-xs text-[var(--fg-muted)]">
              {CERTIFICATIONS.slice(0, 3).map((c) => (
                <li key={c.title}>
                  • {c.title} ({c.issuer})
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </div>
  );
}
