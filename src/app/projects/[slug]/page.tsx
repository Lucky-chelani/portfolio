import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/mdx";
import { ArchitectureBlueprint } from "@/components/architecture-blueprint";
import { FormatterPlayground } from "@/components/formatter-playground";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return getAllCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Project Not Found" };
  return {
    title: `${study.frontmatter.title} — Case Study`,
    description: study.frontmatter.summary,
  };
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mt-10 mb-3 font-display text-2xl font-bold tracking-tight text-[var(--fg)]"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mt-7 mb-2 font-display text-xl font-semibold text-[var(--fg)]"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className="mb-4 text-[15px] leading-[1.78] text-[var(--fg-secondary)]"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className="mb-5 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--fg-secondary)] marker:text-[var(--accent-cyan)]"
      {...props}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-[var(--fg)]" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--accent-cyan)]"
      {...props}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-6 rounded-r-2xl border-l-2 border-[var(--accent-emerald)] bg-[var(--accent-emerald)]/10 px-5 py-4 text-sm leading-relaxed text-[var(--fg)]"
      {...props}
    />
  ),
};

const BADGE_MAP = {
  cyan: "border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)]",
  emerald:
    "border-[var(--accent-emerald)]/40 bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]",
  indigo:
    "border-[var(--accent-indigo)]/40 bg-[var(--accent-indigo)]/10 text-[var(--accent-indigo)]",
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const all = getAllCaseStudies();
  const idx = all.findIndex((c) => c.slug === slug);
  const next = all[(idx + 1) % all.length];
  const { frontmatter: fm } = study;

  return (
    <>
      <article className="mx-auto max-w-4xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Case Studies
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider",
                BADGE_MAP[fm.accent]
              )}
            >
              {fm.category}
            </span>
            <span className="font-mono text-xs text-[var(--fg-muted)]">
              {fm.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-6xl">
            {fm.title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[var(--fg-muted)] sm:text-xl">
            {fm.tagline}
          </p>

          {/* Meta Grid */}
          <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                Role
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--fg)]">{fm.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                Timeline
              </dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[var(--fg)]">
                {fm.year}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                Links
              </dt>
              <dd className="mt-1 flex flex-wrap gap-3 text-xs font-semibold">
                {fm.pubDevUrl ? (
                  <a href={fm.pubDevUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-[var(--accent-cyan)] hover:underline">
                    pub.dev <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : null}
                {fm.playStoreUrl ? (
                  <a href={fm.playStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-[var(--accent-emerald)] hover:underline">
                    Play Store <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : null}
                {fm.liveUrl ? (
                  <a href={fm.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-[var(--accent-cyan)] hover:underline">
                    Live App <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : null}
                {fm.githubUrl ? (
                  <a href={fm.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-[var(--fg)] hover:underline">
                    GitHub <ArrowUpRight className="h-3 w-3" />
                  </a>
                ) : null}
              </dd>
            </div>
          </dl>

          {fm.visibilityNote ? (
            <p className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs text-[var(--fg-muted)]">
              <Info className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
              {fm.visibilityNote}
            </p>
          ) : null}
        </header>

        {/* Architecture Blueprint */}
        <div className="mt-8">
          <ArchitectureBlueprint kind={fm.blueprint} className="p-4 sm:p-6" />
        </div>

        {/* Metrics & Stack Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {fm.metrics.map((m) => (
            <span
              key={m}
              className="rounded-lg border border-[var(--accent-emerald)]/30 bg-[var(--accent-emerald)]/10 px-3 py-1 font-mono text-xs font-medium text-[var(--accent-emerald)]"
            >
              {m}
            </span>
          ))}
          {fm.stack.map((t) => (
            <span
              key={t}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--fg-secondary)]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* MDX Body */}
        <div className="mt-8 border-t border-[var(--border)] pt-2">
          <MDXRemote source={study.content} components={mdxComponents} />
        </div>
      </article>

      {/* Embed the live formatter lab directly on the indian_input_formatter case study! */}
      {study.slug === "indian-input-formatter" ? <FormatterPlayground /> : null}

      {/* Next Case Study */}
      {next && next.slug !== study.slug ? (
        <div className="mx-auto max-w-4xl px-4 pt-12 pb-20 sm:px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
            Next Case Study
          </p>
          <Link
            href={`/projects/${next.slug}`}
            className="group mt-2 flex items-center justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--accent-cyan)]"
          >
            <div>
              <p className="font-display text-2xl font-bold text-[var(--fg)]">
                {next.frontmatter.title}
              </p>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                {next.frontmatter.tagline}
              </p>
            </div>
            <ArrowUpRight className="h-6 w-6 shrink-0 text-[var(--accent-cyan)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      ) : null}
    </>
  );
}
