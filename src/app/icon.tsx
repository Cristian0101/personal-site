import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: "#030303",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "6px",
      }}
    >
      <svg viewBox="0 0 48 32" width="26" height="18" fill="none">
        <path
          stroke="white"
          strokeLinecap="round"
          strokeWidth="3.4"
          d="M19 4h-4a12 12 0 0 0 0 24h24a6 6 0 0 0 0-12H28a6 6 0 0 1 0-12h15"
        />
      </svg>
    </div>,
    { ...size },
  );
}
