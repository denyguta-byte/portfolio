import SharedContainer from "@/components/shared/SharedContainer";
import type { CaseStudyRecord } from "@/lib/portfolio-content";

type CaseStudyHeroProps = {
  caseStudy: CaseStudyRecord;
};

export default function CaseStudyHero({ caseStudy }: CaseStudyHeroProps) {
  return (
    <SharedContainer as="section" className="pt-32">
      <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
        <div className="order-2 md:order-1 md:col-span-8">
          <h1 className="font-headline text-[clamp(3.2rem,10vw,8rem)] font-bold leading-[0.9] tracking-[-0.07em] text-white">
            {caseStudy.hero_title}
          </h1>
          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-[var(--color-outline)]">
                Category
              </p>
              <p className="text-white">{caseStudy.category}</p>
            </div>
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-[var(--color-outline)]">
                Role
              </p>
              <p className="text-white">{caseStudy.role}</p>
            </div>
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-[var(--color-outline)]">
                Client
              </p>
              <p className="text-white">{caseStudy.client}</p>
            </div>
          </div>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[var(--color-text-soft)] md:text-xl">
            {caseStudy.hero_subtitle}
          </p>
        </div>
        <div className="order-1 md:order-2 md:col-span-4">
          <div className="group overflow-hidden bg-[var(--color-surface)]">
            <div className="aspect-square">
              <img
                alt={caseStudy.hero_title}
                className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0"
                src={caseStudy.hero_image_url}
              />
            </div>
          </div>
        </div>
      </div>
    </SharedContainer>
  );
}
