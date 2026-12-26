import { getAllCaseStudies } from "@/lib/mdx";
import { HeroSection } from "@/components/hero-section";
import { ImpactAndMarquee } from "@/components/impact-marquee";
import { FeaturedProjects } from "@/components/featured-projects";
import { FormatterPlayground } from "@/components/formatter-playground";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { StackAndAbout } from "@/components/stack-and-about";
import { ContactSection } from "@/components/contact-section";

export default function HomePage() {
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <HeroSection />
      <ImpactAndMarquee />
      <FeaturedProjects projects={caseStudies} />
      <FormatterPlayground />
      <ExperienceTimeline />
      <StackAndAbout />
      <ContactSection />
    </>
  );
}
