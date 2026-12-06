import { useId } from "react";

/**
 * The site mark: a basketball in the brand gradient (rose, cantaloupe,
 * mint) with midnight seams.
 */
export function Mark({ className = "size-8" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={`shrink-0 ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4d6d" />
          <stop offset="0.55" stopColor="#ffa36c" />
          <stop offset="1" stopColor="#4fd1a5" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="15" fill={`url(#${id})`} />
      <g fill="none" stroke="#07090f" strokeWidth="1.6" strokeLinecap="round">
        <path d="M16 1v30M1 16h30" />
        <path d="M6.5 4.5c5 4.5 5 18.5 0 23M25.5 4.5c-5 4.5-5 18.5 0 23" />
      </g>
    </svg>
  );
}

/**
 * The logo: the mark beside a terminal-style wordmark, "alfarizy" with a
 * blinking mint cursor.
 */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const large = size === "lg";
  return (
    <span className={`inline-flex items-center ${large ? "gap-4" : "gap-3"}`}>
      <Mark className={large ? "size-10" : "size-8"} />
      <span
        className={`font-mono font-medium tracking-tight ${large ? "text-[26px]" : "text-[18px]"}`}
      >
        alfarizy
        <span aria-hidden className="cursor-blink text-mint">
          _
        </span>
      </span>
    </span>
  );
}
