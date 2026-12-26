import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-cyan)]">
        404 · Route Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl">
        This page drifted off the canvas.
      </h1>
      <p className="mt-3 text-sm text-[var(--fg-muted)] sm:text-base">
        The link you followed doesn&apos;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--fg)] px-5 text-sm font-semibold text-[var(--bg)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back Home
      </Link>
    </section>
  );
}
