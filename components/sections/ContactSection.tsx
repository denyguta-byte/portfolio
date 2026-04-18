import SharedButton from "@/components/shared/SharedButton";
import SharedContainer from "@/components/shared/SharedContainer";

export default function ContactSection() {
  return (
    <SharedContainer
      as="section"
      className="bg-[var(--color-surface-low)] py-28 text-center md:py-32"
      id="contact"
    >
      <h2 className="font-headline text-[clamp(4rem,11vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.08em] text-white">
        LET&apos;S CONNECT
      </h2>
      <p className="mx-auto mt-10 max-w-2xl text-xl font-light leading-relaxed text-[var(--color-text-soft)] md:text-2xl">
        Available for selected freelance opportunities and collaborative creative ventures.
      </p>
      <div className="mt-14 flex flex-col justify-center gap-6 md:flex-row md:gap-8">
        <SharedButton
          href="https://wa.me/000000000"
          icon={<span className="material-symbols-outlined text-base">chat</span>}
        >
          WhatsApp
        </SharedButton>
        <SharedButton
          href="mailto:deny@example.com"
          variant="secondary"
          icon={<span className="material-symbols-outlined text-base">mail</span>}
        >
          Email Direct
        </SharedButton>
      </div>
      <p className="mt-16 text-xs uppercase tracking-[0.22em] text-[var(--color-outline-variant)]">
        Currently accepting new projects for Q3 2026
      </p>
    </SharedContainer>
  );
}
