import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0c0a09",
          color: "#e7e5e4",
          backgroundImage: "radial-gradient(#292524 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#a8a29e" }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#fb923c",
            }}
          />
          {profile.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 34, color: "#a8a29e", maxWidth: 900 }}>{profile.headline}</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#78716c" }}>
          Go · TypeScript · Node.js · PostgreSQL · Redis · Next.js
        </div>
      </div>
    ),
    size,
  );
}
