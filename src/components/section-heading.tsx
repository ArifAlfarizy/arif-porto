import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  /** Word or phrase inside `title` rendered with the brand gradient. */
  highlight?: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  index,
  label,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeadingProps) {
  const [before, after] = highlight ? title.split(highlight) : [title, ""];
  const centered = align === "center";

  return (
    <Reveal className={`mb-12 sm:mb-16 ${centered ? "text-center" : ""}`}>
      <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted">
        <span className="bg-gradient-brand size-1.5 rounded-full" />
        <span className="text-foreground">{index}</span>
        <span className="text-white/20">/</span>
        {label}
      </p>
      <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
        {before}
        {highlight && <span className="text-gradient">{highlight}</span>}
        {after}
      </h2>
      {description && (
        <p className={`mt-4 max-w-xl text-lg text-muted ${centered ? "mx-auto" : ""}`}>{description}</p>
      )}
    </Reveal>
  );
}
