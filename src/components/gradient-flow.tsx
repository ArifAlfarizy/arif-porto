/**
 * Animated left-to-right gradient used as a section ground (hero, contact).
 * The whole layer is masked, so its edges fade into the page instead of
 * stopping on a hard line: `edges="bottom"` fades only the foot (the hero,
 * whose top sits under the header); `edges="both"` fades top and foot.
 */
export function GradientFlow({
  strength = 0.55,
  edges = "bottom",
}: {
  strength?: number;
  edges?: "bottom" | "both";
}) {
  const mask =
    edges === "both"
      ? "linear-gradient(to bottom, transparent 0%, black 40%, black 65%, transparent 100%)"
      : "linear-gradient(to bottom, black 0%, black 50%, transparent 100%)";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div
        className="gradient-flow absolute -inset-y-10 left-[-100%] w-[200%] blur-2xl"
        style={{ opacity: strength }}
      />
      {/* Darker on the left where the words sit, so they stay easy to read. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_9_15/0.5),rgb(7_9_15/0.1)_55%,transparent)]" />
      <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
    </div>
  );
}
