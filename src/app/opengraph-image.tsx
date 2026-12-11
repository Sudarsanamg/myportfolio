import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sudarsanam Ganesan — Full Stack Developer";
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
          padding: "72px",
          background:
            "radial-gradient(60% 80% at 78% 30%, rgba(83,104,255,0.35), transparent 62%), radial-gradient(50% 60% at 12% 80%, rgba(168,85,247,0.22), transparent 65%), #05060a",
          color: "#edeef6",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 78%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.16)",
              background: "rgba(255,255,255,0.05)",
              fontSize: 20,
              letterSpacing: 1,
              color: "#cfd9ff",
            }}
          >
            SG
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            Full Stack Developer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 0.95,
            }}
          >
            Sudarsanam Ganesan
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 820,
              fontSize: 28,
              lineHeight: 1.45,
              color: "rgba(255,255,255,0.58)",
            }}
          >
            I build scalable web applications and meaningful digital products —
            thoughtful frontend experiences with reliable backend engineering.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 26,
            fontSize: 20,
            color: "rgba(255,255,255,0.42)",
          }}
        >
          <div style={{ display: "flex", gap: 28 }}>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>Node.js</span>
            <span>PostgreSQL</span>
          </div>
          <span style={{ color: "#7d9bff" }}>Interactive 3D portfolio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
