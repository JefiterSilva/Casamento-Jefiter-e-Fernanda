import { ImageResponse } from "next/og";
import { wedding } from "@/content/wedding";
import { siteName } from "@/lib/site";

export const alt = siteName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const { partnerA, partnerB, dateLabel } = wedding.couple;

  return new ImageResponse(
    (
      <div
        style={{
          background: "#f4efe8",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#4f5d4a",
          letterSpacing: "0.02em",
        }}
      >
        <div
          style={{
            fontSize: 22,
            textTransform: "uppercase",
            letterSpacing: "0.28em",
            opacity: 0.82,
          }}
        >
          Convite de casamento
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: 28,
            fontSize: 84,
            lineHeight: 1.05,
            color: "#3d4d3a",
          }}
        >
          <span>{partnerA}</span>
          <span style={{ fontSize: 42, margin: "12px 0", color: "#485436" }}>
            e
          </span>
          <span>{partnerB}</span>
        </div>
        <div style={{ marginTop: 40, fontSize: 28, color: "#2c2824" }}>
          {dateLabel}
        </div>
      </div>
    ),
    { ...size },
  );
}
