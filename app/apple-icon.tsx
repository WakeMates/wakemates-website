import { ImageResponse } from "next/og";
import { GLYPH_PATH, LOGO } from "@/components/ui/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: full-bleed, iOS applies its own rounded mask. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(180deg, #FFD21A 0%, #FFC400 28%, #FF9C00 64%, #FF7A00 100%)",
        }}
      >
        <svg viewBox="0 0 100 100" width="180" height="180">
          <path d={GLYPH_PATH} fill="none" stroke="#FFFFFF" strokeWidth={LOGO.stroke} strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
