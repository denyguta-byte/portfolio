import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import CaseStudyOutcome from "@/components/case-study/CaseStudyOutcome";
import CaseStudyOverview from "@/components/case-study/CaseStudyOverview";
import CaseStudyProcess from "@/components/case-study/CaseStudyProcess";
import { getCaseStudy } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function CaseStudyPage() {
  const caseStudy = await getCaseStudy();

  return (
    <main>
      <CaseStudyHero caseStudy={caseStudy} />
      <CaseStudyOverview caseStudy={caseStudy} />
      <CaseStudyProcess />
      <CaseStudyOutcome caseStudy={caseStudy} />
    </main>
  );
}
