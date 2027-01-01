import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home screens do not accept SVG icons, so this renders the MK mark as PNG.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ff4f2b" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M14 45V20l9 13 9-13v25M40 19v26M52 19.500 41 32l11 13" fill="none" stroke="#16141b" strokeWidth="5.5" />
        </svg>
      </div>
    ),
    size
  );
}
