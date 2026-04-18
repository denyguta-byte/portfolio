import FeaturedCaseStudySection from "@/components/sections/FeaturedCaseStudySection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import HeroSection from "@/components/sections/HeroSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ToolsSection from "@/components/sections/ToolsSection";
import { getCaseStudy, getWorks } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [works, caseStudy] = await Promise.all([getWorks(), getCaseStudy()]);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ShowcaseSection works={works} />
      <FeaturedCaseStudySection caseStudy={caseStudy} />
      <ProcessSection />
      <ToolsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
