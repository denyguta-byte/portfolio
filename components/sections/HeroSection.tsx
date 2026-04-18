import SharedButton from "@/components/shared/SharedButton";
import SharedContainer from "@/components/shared/SharedContainer";
import { heroImages } from "@/lib/portfolio-content";

export default function HeroSection() {
  return (
    <SharedContainer
      as="section"
      className="flex min-h-screen flex-col justify-center pb-24 pt-32"
    >
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
        <div className="md:col-span-8">
          <h1 className="font-headline text-[clamp(4rem,12vw,10rem)] font-extrabold leading-[0.84] tracking-[-0.08em] text-white">
            DENY GUTAWAN
          </h1>
          <h2 className="mt-8 font-headline text-[clamp(2rem,5vw,4rem)] italic leading-tight text-[var(--color-text-soft)]">
            Content Writer & UX Copywriter.
          </h2>
          <p className="mt-10 max-w-2xl text-xl font-light leading-relaxed text-[var(--color-text-soft)] md:text-2xl">
            Strategic and user-centered content for digital products and brand communication.
          </p>
          <div className="mt-12 flex flex-wrap gap-6">
            <SharedButton href="/case-study">View Case Study</SharedButton>
            <SharedButton href="/#contact" variant="secondary">
              Contact Me
            </SharedButton>
          </div>
        </div>

        <div className="flex flex-col gap-12 pt-4 md:col-span-4 md:pt-48">
          {heroImages.map((image, index) => (
            <div
              className={`${index === 1 ? "hidden md:block" : ""} group overflow-hidden bg-[var(--color-surface)]`}
              key={image.alt}
            >
              <div className="aspect-square">
                <img
                  alt={image.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading={index === 0 ? "eager" : "lazy"}
                  src={image.image}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SharedContainer>
  );
}
