import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "9999px",
          background: "#FFFFFF",
          border: "2.5px solid #202020",
          color: "#090C1D",
          fontSize: 13,
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        R2
      </div>
    ),
    { ...size }
  );
}
