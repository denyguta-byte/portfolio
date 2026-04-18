import SharedContainer from "@/components/shared/SharedContainer";
import { socialLinks } from "@/lib/portfolio-content";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[var(--color-bg)]">
      <SharedContainer
        as="div"
        className="mt-20 flex flex-col gap-8 py-20 md:mt-32 md:flex-row md:items-center md:justify-between"
      >
        <div className="font-headline text-lg text-white">DENY GUTAWAN</div>
        <p className="max-w-md text-[10px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
          © 2026 Deny Gutawan. All rights reserved. Content Writer & UX Copywriter.
        </p>
        <div className="flex gap-8">
          {socialLinks.map((item) => (
            <a
              className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-muted)] transition hover:text-white"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </div>
      </SharedContainer>
    </footer>
  );
}
