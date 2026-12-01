import { ImageResponse } from "next/og";
import { wedding } from "@/content/wedding";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const monogram = `${wedding.couple.partnerA[0]}${wedding.couple.partnerB[0]}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#4f5d4a",
          color: "#f4efe8",
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: "0.04em",
        }}
      >
        {monogram}
      </div>
    ),
    { ...size },
  );
}
