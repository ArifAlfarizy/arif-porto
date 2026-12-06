/**
 * Animated left-to-right gradient used as a section ground (hero, contact).
 * Its foot fades into the page ground below.
 */
export function GradientFlow({ strength = 0.55 }: { strength?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="gradient-flow absolute inset-y-0 left-[-100%] w-[200%] blur-2xl"
        style={{ opacity: strength }}
      />
      {/* Darker on the left where the words sit, so they stay easy to read. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_9_15/0.5),rgb(7_9_15/0.1)_55%,transparent)]" />
      <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-b from-transparent to-bg" />
    </div>
  );
}
