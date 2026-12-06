import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
};

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <p className="flex items-center gap-3 font-mono text-xs text-muted">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-border" />
        {label}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 max-w-xl text-muted">{description}</p>}
    </Reveal>
  );
}
