import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ProjectCategory } from "@/data/site";

export type BlueprintKind =
  | "formatter"
  | "vetaxis"
  | "veerangana"
  | "trovia"
  | "scribble"
  | "tnp";

export interface CaseStudyFrontmatter {
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  role: string;
  status: string;
  featuredOrder: number;
  accent: "cyan" | "emerald" | "indigo";
  blueprint: BlueprintKind;
  metrics: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  pubDevUrl?: string;
  visibilityNote?: string;
  summary: string;
}

export interface CaseStudy {
  slug: string;
  frontmatter: CaseStudyFrontmatter;
  content: string;
}

const PROJECTS_DIR = path.join(process.cwd(), "src", "content", "projects");

export function getAllCaseStudies(): CaseStudy[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const items = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      frontmatter: data as CaseStudyFrontmatter,
      content,
    };
  });

  return items.sort(
    (a, b) => a.frontmatter.featuredOrder - b.frontmatter.featuredOrder
  );
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    frontmatter: data as CaseStudyFrontmatter,
    content,
  };
}
