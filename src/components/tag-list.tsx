import { TechIcon } from "./tech-icon";

/** The tools a piece of work used, each with its real logo. */
export function TagList({ items, label = "Built with" }: { items: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex h-8 items-center gap-2 rounded-[var(--r-sm)] border border-line px-3 text-sm text-fg/85"
        >
          <TechIcon name={item} className="size-3.5" />
          {item}
        </li>
      ))}
    </ul>
  );
}
