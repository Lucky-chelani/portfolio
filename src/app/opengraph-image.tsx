import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "68px",
          background:
            "linear-gradient(135deg, #060a13 0%, #0f172a 55%, #0b1220 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 24,
              color: "#38bdf8",
              letterSpacing: "0.08em",
            }}
          >
            LUCKYCHELANI.TECH
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(52, 211, 153, 0.45)",
              background: "rgba(52, 211, 153, 0.14)",
              color: "#34d399",
              fontSize: 20,
            }}
          >
            160/160 pub.dev · 2× Hackathon Winner
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Lucky Chelani
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#cbd5e1",
              maxWidth: "920px",
              lineHeight: 1.3,
            }}
          >
            Flutter Developer &amp; Mobile Engineering Lead — Building production
            apps, real-time systems, and zero-dependency Dart packages.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          <span>Vet Axis</span>
          <span style={{ color: "#38bdf8" }}>•</span>
          <span>2xCabs</span>
          <span style={{ color: "#34d399" }}>•</span>
          <span>Veerangana</span>
          <span style={{ color: "#818cf8" }}>•</span>
          <span>indian_input_formatter</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
