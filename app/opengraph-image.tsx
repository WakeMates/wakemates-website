import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const RAY_ANGLES = [-72, -36, 0, 36, 72];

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
          padding: "72px 80px 0",
          background: "linear-gradient(180deg, #FFF8F1 0%, #FFEFE3 34%, #FFC49B 72%, #F4964A 100%)",
          color: "#3E2C41",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em" }}>wakemates</div>
          <div
            style={{
              display: "flex",
              maxWidth: 900,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
            }}
          >
            wake up to your mates, not a siren.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <svg viewBox="0 0 100 56" width="640" height="358">
            {RAY_ANGLES.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 50 56)`}>
                <polygon points="46.8,30 53.2,30 50,4" fill="#3E2C41" fillOpacity="0.16" />
              </g>
            ))}
            <path d="M30 56 A20 20 0 0 1 70 56 Z" fill="#FFD97A" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
