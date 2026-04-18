import SharedContainer from "@/components/shared/SharedContainer";
import type { CaseStudyRecord } from "@/lib/portfolio-content";

type CaseStudyOverviewProps = {
  caseStudy: CaseStudyRecord;
};

function splitParagraphs(text: string) {
  return text.split("\n\n").filter(Boolean);
}

export default function CaseStudyOverview({ caseStudy }: CaseStudyOverviewProps) {
  return (
    <>
      <SharedContainer as="section" className="mt-28 bg-[var(--color-surface-low)] py-28 md:mt-40 md:py-32">
        <div className="grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-24">
          <div>
            <h2 className="font-headline text-4xl tracking-[-0.04em] text-white">
              Project Overview
            </h2>
            {splitParagraphs(caseStudy.overview_body).map((paragraph) => (
              <p className="mt-8 leading-relaxed text-[var(--color-text-soft)]" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h2 className="font-headline text-4xl tracking-[-0.04em] text-white">
              The Challenge
            </h2>
            {splitParagraphs(caseStudy.challenge_body).map((paragraph) => (
              <p className="mt-8 leading-relaxed text-[var(--color-text-soft)]" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </SharedContainer>

      <SharedContainer as="section" className="mt-24 md:mt-32">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="bg-[var(--color-surface)] p-10 md:col-span-4 md:p-12">
            <h3 className="font-headline text-2xl text-white">Objectives</h3>
            <ul className="mt-6 space-y-4">
              {caseStudy.objectives.map((objective) => (
                <li className="flex items-start gap-3" key={objective}>
                  <span className="material-symbols-outlined mt-0.5 text-sm text-[var(--color-accent)]">
                    check_circle
                  </span>
                  <span className="text-sm text-[var(--color-text-soft)]">{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-8 md:col-span-8 md:grid-cols-2">
            <div className="overflow-hidden bg-[var(--color-surface-high)]">
              <div className="aspect-square">
                <img
                  alt="Case study visual left"
                  className="h-full w-full object-cover grayscale"
                  src={caseStudy.image_mid_left_url}
                />
              </div>
            </div>
            <div className="overflow-hidden bg-[var(--color-surface-high)]">
              <div className="aspect-square">
                <img
                  alt="Case study visual right"
                  className="h-full w-full object-cover grayscale"
                  src={caseStudy.image_mid_right_url}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-12 md:max-w-3xl">
            <p className="mb-4 text-[10px] uppercase tracking-[0.24em] text-[var(--color-outline)]">
              My Role
            </p>
            <h3 className="font-headline text-3xl italic text-white">{caseStudy.role}</h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-soft)]">
              {caseStudy.role_description}
            </p>
          </div>
        </div>
      </SharedContainer>
    </>
  );
}
