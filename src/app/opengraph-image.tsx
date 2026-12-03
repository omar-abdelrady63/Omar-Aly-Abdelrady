import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BADGES = [
  "React & Next.js",
  "TypeScript",
  "Node.js",
  "Socket.io",
  "AI Systems",
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 82% 24%, rgba(13, 148, 136, 0.28), rgba(6, 9, 15, 0) 52%), radial-gradient(circle at 18% 82%, rgba(56, 189, 248, 0.2), rgba(6, 9, 15, 0) 48%), #06090F",
          color: "#F1F5F9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#38BDF8",
            }}
          >
            FULL-STACK WEB DEVELOPER
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#F8FAFC",
            }}
          >
            {profile.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#94A3B8",
              maxWidth: "920px",
            }}
          >
            Building scalable web apps, real-time WebSocket platforms, and AI
            systems with clean engineering and effortless UX.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            {BADGES.map((badge) => (
              <div
                key={badge}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 20px",
                  borderRadius: "999px",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  backgroundColor: "rgba(11, 17, 30, 0.9)",
                  color: "#E2E8F0",
                  fontSize: "20px",
                  fontWeight: 500,
                }}
              >
                {badge}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(30, 41, 59, 0.9)",
              paddingTop: "22px",
              fontSize: "20px",
              color: "#94A3B8",
            }}
          >
            <div style={{ display: "flex" }}>
              Port Said, Egypt · Global Remote
            </div>
            <div style={{ display: "flex", color: "#2DD4BF" }}>
              github.com/omar-abdelrady63
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
