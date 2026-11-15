import { ImageResponse } from "next/og";
import { GLYPH_PATH, LOGO } from "@/components/ui/logo";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "wake up to your mates, not a siren.";

/**
 * Fetch a subset of Bricolage Grotesque as TTF for the card (falls back to the default font).
 * Cached, so the image is still prerendered once at build time.
 */
async function loadDisplayFont(text: string) {
  "use cache";
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@800&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return undefined;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return undefined;
  }
}

export default async function OpengraphImage() {
  const font = await loadDisplayFont(`${HEADLINE}wakemates`);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "linear-gradient(160deg, #FFF9F0 0%, #FFF1DA 45%, #FFD58A 100%)",
          color: "#3E2C41",
          fontFamily: font ? "Bricolage" : undefined,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 34, maxWidth: 640 }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em" }}>wakemates</div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.045em" }}>
            {HEADLINE}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 360,
            height: 360,
            borderRadius: 81,
            background: "linear-gradient(180deg, #FFD21A 0%, #FFC400 28%, #FF9C00 64%, #FF7A00 100%)",
            boxShadow: "0 40px 80px -30px rgba(255, 122, 0, 0.7)",
          }}
        >
          <svg viewBox="0 0 100 100" width="360" height="360">
            <path d={GLYPH_PATH} fill="none" stroke="#FFFFFF" strokeWidth={LOGO.stroke} strokeLinecap="round" />
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Bricolage", data: font, weight: 800, style: "normal" }] : undefined,
    },
  );
}
