import { TechIcon } from "./tech-icon";

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-subtle px-2 py-1 font-mono text-xs text-muted"
        >
          <TechIcon name={item} className="size-3" />
          {item}
        </li>
      ))}
    </ul>
  );
}
