import SharedContainer from "@/components/shared/SharedContainer";
import { testimonials } from "@/lib/portfolio-content";

export default function TestimonialsSection() {
  return (
    <SharedContainer as="section" className="bg-[var(--color-bg)] py-28 md:py-32">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {testimonials.map((item) => (
          <article
            className="border-l-4 border-[var(--color-accent)] bg-[var(--color-surface)] p-10 md:p-12"
            key={item.name}
          >
            <p className="font-headline text-2xl italic leading-relaxed text-white">
              “{item.quote}”
            </p>
            <div className="mt-8 flex flex-col">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white">
                {item.name}
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-outline)]">
                {item.role}
              </span>
            </div>
          </article>
        ))}
      </div>
    </SharedContainer>
  );
}
