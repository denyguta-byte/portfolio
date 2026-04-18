import SharedContainer from "@/components/shared/SharedContainer";
import { tools } from "@/lib/portfolio-content";

export default function ToolsSection() {
  return (
    <SharedContainer
      as="section"
      className="flex flex-col items-center bg-[var(--color-surface-lowest)] py-20 md:py-24"
      id="tools"
    >
      <p className="mb-8 text-[11px] uppercase tracking-[0.26em] text-[var(--color-outline)]">
        Technical Toolkit
      </p>
      <div className="flex max-w-3xl flex-wrap justify-center gap-4">
        {tools.map((tool) => (
          <span
            className="bg-[var(--color-surface-bright)] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-soft)]"
            key={tool}
          >
            {tool}
          </span>
        ))}
      </div>
    </SharedContainer>
  );
}
