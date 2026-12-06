const edgeFade = "linear-gradient(to bottom, transparent 0%, black 22%, black 70%, transparent 100%)";

/**
 * Animated gradient glow used as a section ground (hero, contact): one
 * merged blend of rose red, cantaloupe and mint that swirls and breathes in
 * place near the middle of the section and fades out before the edges.
 */
export function GradientFlow({
  strength = 0.65,
  className = "top-[45%] left-1/2",
}: {
  strength?: number;
  /** Where the glow's centre sits inside the section. */
  className?: string;
}) {
  return (
    // The vertical mask brings the glow to zero at the section's top and
    // bottom, so it never ends on a hard line against a plain section.
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      <div
        className={`glow-breathe absolute size-[min(900px,120vw)] ${className}`}
        style={{ opacity: strength }}
      >
        <div className="glow-swirl absolute inset-0 rounded-full blur-[80px]" />
      </div>
      <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
    </div>
  );
}
