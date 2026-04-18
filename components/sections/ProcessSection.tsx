import SharedContainer from "@/components/shared/SharedContainer";
import SharedSectionTitle from "@/components/shared/SharedSectionTitle";
import { methodologySteps } from "@/lib/portfolio-content";

export default function ProcessSection() {
  return (
    <SharedContainer as="section" className="py-28 md:py-32">
      <SharedSectionTitle align="center" title="THE METHODOLOGY" />
      <div className="mt-20 grid grid-cols-1 gap-0 md:grid-cols-5">
        {methodologySteps.map((step, index) => (
          <article
            className={`flex min-h-[260px] flex-col justify-between border border-[var(--color-outline-variant)] p-8 transition hover:bg-[var(--color-surface)] ${
              index > 0 ? "md:border-l-0" : ""
            }`}
            key={step.number}
          >
            <span className="font-headline text-4xl italic text-[var(--color-outline)]">
              {step.number}
            </span>
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-soft)]">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </SharedContainer>
  );
}
