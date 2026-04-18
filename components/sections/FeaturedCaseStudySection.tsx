import SharedButton from "@/components/shared/SharedButton";
import SharedContainer from "@/components/shared/SharedContainer";
import type { CaseStudyRecord } from "@/lib/portfolio-content";

type FeaturedCaseStudySectionProps = {
  caseStudy: CaseStudyRecord;
};

export default function FeaturedCaseStudySection({
  caseStudy,
}: FeaturedCaseStudySectionProps) {
  return (
    <SharedContainer as="section" className="bg-[var(--color-surface-high)] py-28 md:py-32">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            {[caseStudy.image_mid_left_url, caseStudy.image_mid_right_url].map((image, index) => (
              <div
                className={`${index === 1 ? "mt-12" : ""} overflow-hidden bg-[var(--color-bg)]`}
                key={image}
              >
                <div className="aspect-square">
                  <img
                    alt={index === 0 ? "Case study visual left" : "Case study visual right"}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    src={image}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.26em] text-[var(--color-accent)]">
            Featured Case Study
          </p>
          <h2 className="font-headline text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-none tracking-[-0.06em] text-white">
            {caseStudy.hero_title}
          </h2>

          <div className="my-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-white">
                Role
              </p>
              <p className="text-[var(--color-text-soft)]">{caseStudy.role}</p>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-white">
                Challenge
              </p>
              <p className="text-[var(--color-text-soft)]">{caseStudy.challenge_body}</p>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-xl font-light leading-relaxed text-[var(--color-text)]">
              {caseStudy.hero_subtitle}
            </p>
            <p className="leading-relaxed text-[var(--color-text-soft)]">
              {caseStudy.role_description}
            </p>
          </div>

          <div className="mt-12">
            <SharedButton
              href="/case-study"
              variant="ghost"
              className="px-0 py-0"
              icon={
                <span className="material-symbols-outlined transition group-hover:translate-x-1">
                  arrow_forward
                </span>
              }
            >
              Read Full Case Study
            </SharedButton>
          </div>
        </div>
      </div>
    </SharedContainer>
  );
}
