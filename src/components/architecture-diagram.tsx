"use client";

import { useReducedMotion } from "motion/react";

type Box = { x: number; title: string; sub: string };

const BOX_Y = 216;
const BOX_W = 156;
const BOX_H = 60;

const services: Box[] = [
  { x: 2, title: "Auth Service", sub: "Node.js · OAuth" },
  { x: 182, title: "Fields Service", sub: "Node.js · slots" },
  { x: 362, title: "Booking Service", sub: "Laravel · payments" },
];

const databases = [
  { cx: 80, label: "auth_db" },
  { cx: 260, label: "fields_slot_db" },
  { cx: 440, label: "booking_db" },
];

// Request paths: client → gateway → each service → its own database.
const requestPaths = [
  "M260 50 V96",
  "M220 156 C220 190 80 182 80 216",
  "M260 156 V216",
  "M300 156 C300 190 440 182 440 216",
  ...databases.map((db) => `M${db.cx} 276 V332`),
];

// Packets pass behind the boxes (drawn later), so they look like they
// enter and leave each node on their way to the database.
const packetPaths = [
  "M260 50 V126 L220 156 C220 190 80 182 80 216 V332",
  "M260 50 V332",
  "M260 50 V126 L300 156 C300 190 440 182 440 216 V332",
];

const internalPath = "M400 276 C400 312 320 312 320 276";

/**
 * Animated diagram of the Sport Booking System, redrawn from the
 * architecture doc in the project's repository.
 */
export function ArchitectureDiagram() {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 520 400"
      role="img"
      aria-label="Client requests go through an API gateway to an auth service, a fields service and a booking service, each with its own database."
      className="h-auto w-full font-mono"
    >
      <g fill="none" strokeWidth="1.5">
        {requestPaths.map((d) => (
          <g key={d}>
            <path d={d} className="stroke-border" />
            <path d={d} strokeDasharray="4 8" className="animate-flow stroke-accent/70" />
          </g>
        ))}
        <path d={internalPath} strokeDasharray="2 4" className="stroke-muted/60" />
      </g>
      <text x="360" y="324" textAnchor="middle" className="fill-muted text-[12px]">
        internal call
      </text>

      {!reduceMotion &&
        packetPaths.map((d, i) => (
          <circle key={d} r="3.5" className="fill-accent">
            <animateMotion dur="3s" begin={`-${i}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}

      <rect x="200" y="16" width="120" height="34" rx="17" className="fill-card stroke-border" />
      <text x="260" y="38" textAnchor="middle" className="fill-foreground text-[14px]">
        Client
      </text>

      <rect x="140" y="96" width="240" height="60" rx="10" className="fill-card stroke-accent" />
      <text x="260" y="123" textAnchor="middle" className="fill-foreground text-[16px] font-semibold">
        API Gateway
      </text>
      <text x="260" y="142" textAnchor="middle" className="fill-muted text-[12px]">
        JWT · routing · rate limit
      </text>

      {services.map((s) => (
        <g key={s.title}>
          <rect x={s.x} y={BOX_Y} width={BOX_W} height={BOX_H} rx="10" className="fill-card stroke-border" />
          <text
            x={s.x + BOX_W / 2}
            y={BOX_Y + 26}
            textAnchor="middle"
            className="fill-foreground text-[14px] font-semibold"
          >
            {s.title}
          </text>
          <text x={s.x + BOX_W / 2} y={BOX_Y + 45} textAnchor="middle" className="fill-muted text-[12px]">
            {s.sub}
          </text>
        </g>
      ))}

      {databases.map(({ cx, label }) => (
        <g key={label}>
          <path
            d={`M${cx - 56} 340 V380 A56 8 0 0 0 ${cx + 56} 380 V340`}
            className="fill-subtle stroke-border"
          />
          <ellipse cx={cx} cy="340" rx="56" ry="8" className="fill-card stroke-border" />
          <text x={cx} y="368" textAnchor="middle" className="fill-muted text-[12px]">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
