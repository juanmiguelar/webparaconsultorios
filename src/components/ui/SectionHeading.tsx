type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  id,
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = tone === "light" ? "text-canvas" : "text-ink-950";
  const descriptionColor = tone === "light" ? "text-line" : "text-ink-700";
  const eyebrowColor = tone === "light" ? "text-accent-300" : "text-accent-700";

  return (
    <div className={`max-w-2xl ${alignClasses}`}>
      {eyebrow ? (
        <p className={`text-sm font-semibold uppercase tracking-wide ${eyebrowColor}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={`mt-3 text-3xl font-semibold tracking-tight sm:text-4xl ${titleColor}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 max-w-prose text-lg leading-relaxed ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
