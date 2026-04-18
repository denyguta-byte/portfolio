type SharedSectionTitleProps = {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  className?: string;
};

export default function SharedSectionTitle({
  eyebrow,
  title,
  align = "left",
  className = "",
}: SharedSectionTitleProps) {
  return (
    <div className={`${align === "center" ? "text-center" : ""} ${className}`.trim()}>
      {eyebrow ? (
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.26em] text-[var(--color-outline)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-headline text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-[0.92] tracking-[-0.06em] text-white">
        {title}
      </h2>
    </div>
  );
}
