import { ImageResponse } from "next/og";

export const alt = "GrowTech Innovation — Website, aplikasi, dan cloud untuk bisnis";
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
          background: "linear-gradient(135deg, #062c1c 0%, #0a3a26 55%, #0d4a31 100%)",
          color: "#f5f7f3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 28,
            letterSpacing: -1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "#2fb46d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                color: "#062c1c",
                fontSize: 24,
              }}
            >
              G
            </div>
            <span style={{ fontWeight: 800 }}>GrowTech.</span>
          </div>
          <span style={{ color: "#a9d8bd", fontSize: 22 }}>growtech.id</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3, maxWidth: 980 }}>
            Website, aplikasi, dan cloud untuk bisnis yang tumbuh.
          </div>
          <div style={{ fontSize: 30, color: "#c6e5d2", lineHeight: 1.4, maxWidth: 880 }}>
            Satu tim dari diskusi, desain, pengembangan, sampai perawatan.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 22, color: "#d7efe0" }}>
          {["Website", "Aplikasi Mobile", "Cloud", "Maintenance"].map((item) => (
            <div
              key={item}
              style={{
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 999,
                padding: "10px 22px",
                background: "rgba(255,255,255,0.06)",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
