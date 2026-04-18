import Link from "next/link";
import type { WorkRecord } from "@/lib/portfolio-content";

type ShowcaseCardProps = {
  project: WorkRecord;
};

export default function ShowcaseCard({ project }: ShowcaseCardProps) {
  const content = (
    <>
      <div className="mb-6 overflow-hidden bg-[var(--color-surface)]">
        <div className="aspect-square">
          <img
            alt={project.title}
            className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
            loading="lazy"
            src={project.image_url}
          />
        </div>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            className="bg-[var(--color-surface-low)] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--color-accent)]"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-xl font-bold text-white">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-soft)]">
        {project.subtitle}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--color-outline-variant)] pt-4 text-[10px] uppercase tracking-[0.22em] text-[var(--color-text)]">
        <span>{project.is_featured_tab}</span>
        <span>#{project.sort_order}</span>
      </div>
    </>
  );

  if (project.is_featured_tab === "Case Study") {
    return (
      <Link className="group flex flex-col outline-none" href="/case-study">
        {content}
      </Link>
    );
  }

  return <div className="group flex flex-col">{content}</div>;
}
