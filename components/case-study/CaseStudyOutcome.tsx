import SharedButton from "@/components/shared/SharedButton";
import SharedContainer from "@/components/shared/SharedContainer";
import type { CaseStudyRecord } from "@/lib/portfolio-content";

type CaseStudyOutcomeProps = {
  caseStudy: CaseStudyRecord;
};

export default function CaseStudyOutcome({ caseStudy }: CaseStudyOutcomeProps) {
  return (
    <>
      <SharedContainer as="section" className="mt-28 flex justify-center md:mt-40">
        <div className="max-w-4xl text-center">
          <h2 className="font-headline text-[clamp(3rem,6vw,4.5rem)] tracking-[-0.05em] text-white">
            The Outcome
          </h2>
          <div className="mt-10 bg-[rgba(0,78,232,0.08)] p-10 md:p-12">
            <p className="font-headline text-3xl italic leading-relaxed text-white">
              “{caseStudy.outcome_quote}”
            </p>
          </div>
          <div className="mt-12 text-left">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-white">
              Reflection
            </h3>
            <p className="mt-8 text-lg leading-relaxed text-[var(--color-text-soft)]">
              {caseStudy.reflection_body}
            </p>
          </div>
        </div>
      </SharedContainer>

      <SharedContainer as="section" className="mb-24 mt-28 text-center md:mt-40">
        <div className="inline-flex flex-col items-center">
          <h4 className="font-headline text-2xl text-white">Ready to see more?</h4>
          <div className="mt-8 flex flex-col gap-6 md:flex-row">
            <SharedButton href="/">Back to Portfolio</SharedButton>
            <SharedButton href="/#contact" variant="secondary">
              Contact Deny
            </SharedButton>
          </div>
        </div>
      </SharedContainer>
    </>
  );
}
