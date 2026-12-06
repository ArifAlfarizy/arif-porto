/**
 * The logo: a JSX-style tag, <arif />, set in the mono face. The brackets are
 * muted and the slash takes the accent.
 */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span
      className={`font-mono font-medium tracking-tight whitespace-nowrap ${
        size === "lg" ? "text-[28px]" : "text-[18px]"
      }`}
    >
      <span className="text-muted">&lt;</span>
      arif
      <span className="text-muted"> </span>
      <span className="text-accent">/</span>
      <span className="text-muted">&gt;</span>
    </span>
  );
}
