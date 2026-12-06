/**
 * A section's h2: a plain sentence, optionally followed by a grey second
 * sentence. Sits on the left line, first in its section.
 */
export function SectionHeading({ title, muted }: { title: string; muted?: string }) {
  return (
    <div>
      <span aria-hidden className="bar-brand mb-6 block h-1 w-12 rounded-full" />
      <h2 className="h2 max-w-[22ch] lg:max-w-[28ch]">
        {title}
        {muted && <span className="text-muted"> {muted}</span>}
      </h2>
    </div>
  );
}
