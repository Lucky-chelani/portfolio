import type { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/mdx";
import { ProjectsDirectory } from "@/components/projects-directory";
import { Reveal } from "@/components/motion-primitives";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore Lucky Chelani's Flutter apps, pub.dev packages, full-stack web platforms, AI/Web3 builds, and native Android projects.",
};

export default function ProjectsPage() {
  const caseStudies = getAllCaseStudies();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 sm:pt-36">
      <Reveal className="mb-12">
        <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-cyan)]">
          Complete Index
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-6xl">
          Projects &amp; Case Studies
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
          Filter by domain or search by technology across shipped mobile products,
          open-source Dart packages, real-time servers, and Web3/Android experiments.
        </p>
      </Reveal>

      <ProjectsDirectory caseStudies={caseStudies} />
    </div>
  );
}
