import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const gradient = "linear-gradient(110deg, #5c8dff 0%, #a99cf0 45%, #ffa36c 100%)";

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
          color: "#e8ebf2",
          backgroundColor: "#07090f",
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(92,141,255,0.35), transparent 45%), radial-gradient(circle at 100% 100%, rgba(255,163,108,0.3), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#98a0b3" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, backgroundImage: gradient }} />
          {profile.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -4 }}>
            M. Arif&nbsp;
            <span style={{ backgroundImage: gradient, backgroundClip: "text", color: "transparent" }}>
              {profile.shortName}
            </span>
          </div>
          <div style={{ fontSize: 36, color: "#c5cad6" }}>{profile.tagline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#98a0b3" }}>
          Go · TypeScript · Node.js · PostgreSQL · Redis · Next.js
        </div>
      </div>
    ),
    size,
  );
}
