import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { getAllCaseStudies } from "@/lib/mdx";
import { Providers } from "@/components/providers";
import { ScrollProgress, ScrollRuler } from "@/components/motion-primitives";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Lucky Chelani",
    "Flutter Developer",
    "Mobile Application Developer",
    "Dart",
    "indian_input_formatter",
    "pub.dev",
    "Vet Axis",
    "2xCabs",
    "Veerangana",
    "React",
    "Next.js",
    "Bhopal",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: `${SITE.name} Portfolio`,
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
    creator: "@lucky30306",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const paletteProjects = getAllCaseStudies().map((c) => ({
    slug: c.slug,
    title: c.frontmatter.title,
    category: c.frontmatter.category,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    jobTitle: SITE.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhopal",
      addressCountry: "IN",
    },
    sameAs: [
      SITE.links.github,
      SITE.links.linkedin,
      SITE.links.pubdev,
      SITE.links.leetcode,
      SITE.links.x,
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <ScrollProgress />
          <ScrollRuler />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CommandPalette projects={paletteProjects} />
        </Providers>
      </body>
    </html>
  );
}
