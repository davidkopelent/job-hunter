import { ImageResponse } from "next/og";

// iOS home screen icons can't be SVG, so app/icon.svg is redrawn as a PNG. iOS rounds the corners itself.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#18181b" }}>
        <svg width="140" height="140" viewBox="4 4 24 24">
          <circle cx="16" cy="16" r="9.5" fill="none" stroke="#fff" strokeWidth="2" />
          <path d="M16 16V8.5A7.5 7.5 0 0 1 23.5 16Z" fill="#fff" />
          <circle cx="11.5" cy="19.5" r="1.75" fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}
