/**
 * The site's three colours as ready-made class sets, so a component can take
 * a `tone` and colour its marks consistently. Class names are written out in
 * full so Tailwind sees them.
 */
export type Tone = "rose" | "pop" | "mint";

export const tones: Record<Tone, { text: string; bg: string; border: string; glow: string }> = {
  rose: {
    text: "text-accent",
    bg: "bg-accent",
    border: "hover:border-accent/50",
    glow: "rgb(255 77 109 / 0.32)",
  },
  pop: {
    text: "text-pop",
    bg: "bg-pop",
    border: "hover:border-pop/50",
    glow: "rgb(255 163 108 / 0.3)",
  },
  mint: {
    text: "text-mint",
    bg: "bg-mint",
    border: "hover:border-mint/50",
    glow: "rgb(79 209 165 / 0.3)",
  },
};

/** Cycles through the three colours for lists (stack groups, hobbies). */
export const toneCycle: Tone[] = ["rose", "pop", "mint"];
