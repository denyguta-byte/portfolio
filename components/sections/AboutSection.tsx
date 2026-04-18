import SharedContainer from "@/components/shared/SharedContainer";

export default function AboutSection() {
  return (
    <SharedContainer as="section" className="bg-[var(--color-surface-low)] py-28 md:py-32" id="about">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="font-headline text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-[-0.06em] text-white">
            THE NARRATIVE ARCHITECT
          </h2>
        </div>
        <div className="space-y-12 md:col-span-7">
          <p className="max-w-4xl text-2xl font-light leading-relaxed text-[var(--color-text)] md:text-3xl">
            I bridge the gap between product strategy and human connection through
            precise language. Based in the digital space, I help brands articulate their
            value through research-driven content and intentional UX copy.
          </p>
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--color-outline-variant)] pt-12 md:grid-cols-2">
            <div>
              <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.26em] text-[var(--color-accent)]">
                What I Do
              </p>
              <ul className="space-y-4 font-headline text-2xl italic text-white">
                <li>Website Content Writing</li>
                <li>UX Copywriting</li>
                <li>Social Media Content</li>
                <li>Content Structuring</li>
              </ul>
            </div>
            <div className="flex items-end">
              <span className="material-symbols-outlined text-6xl text-[var(--color-outline)]">
                edit_note
              </span>
            </div>
          </div>
        </div>
      </div>
    </SharedContainer>
  );
}
