import SharedContainer from "@/components/shared/SharedContainer";
import { caseStudyProcessSteps } from "@/lib/portfolio-content";

export default function CaseStudyProcess() {
  return (
    <SharedContainer as="section" className="mt-28 md:mt-40">
      <h2 className="text-center font-headline text-[clamp(2.75rem,5vw,4.5rem)] tracking-[-0.05em] text-white">
        Structured Workflow
      </h2>
      <div className="mt-16 grid grid-cols-1 border-t border-white/10 md:grid-cols-3">
        {caseStudyProcessSteps.map((step, index) => (
          <article
            className={`border-white/10 p-10 transition hover:bg-[var(--color-surface)] md:p-12 ${
              index % 3 !== 2 ? "md:border-r" : ""
            } ${index > 2 ? "border-t" : ""}`}
            key={step.number}
          >
            <span className="mb-6 block font-headline text-4xl text-[var(--color-outline)]">
              {step.number}
            </span>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-white">
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-text-soft)]">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </SharedContainer>
  );
}
