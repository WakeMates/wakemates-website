import type { SVGProps } from "react";

/**
 * Vector recreation of the WakeMates app icon: a rounded-stroke sunrise
 * (half-sun arc + 7 rays) over a voice waveform, in a 100×100 grid.
 * Reuse these pieces for every sun on the site so it stays on-brand.
 */
export const LOGO = {
  cx: 50,
  cy: 51.5,
  r: 19,
  rayIn: 26,
  rayOut: 37.5,
  stroke: 3.8,
  barsY: 71.6,
  barGap: 5.9,
  /** Half-length of each waveform bar's centerline, left to right. */
  bars: [2.8, 8.2, 3.3, 11, 3.3, 6.5, 12, 6.5, 3.3, 11, 3.3, 8.2, 2.8],
} as const;

/** Ray angles in degrees from vertical, every 30° across the horizon. */
export const RAY_ANGLES = [-90, -60, -30, 0, 30, 60, 90] as const;

/** Top half of a circle, drawn left to right. */
export function arcPath(cx: number, cy: number, r: number) {
  return `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`;
}

/** The whole glyph (sun, rays, waveform) as one path, for SVG and OG images alike. */
export const GLYPH_PATH = (() => {
  const { cx, cy, r, rayIn, rayOut, barsY, barGap, bars } = LOGO;
  const f = (n: number) => +n.toFixed(2);
  const rays = RAY_ANGLES.map((a) => {
    const t = (a * Math.PI) / 180;
    const [s, c] = [Math.sin(t), Math.cos(t)];
    return `M${f(cx + rayIn * s)} ${f(cy - rayIn * c)}L${f(cx + rayOut * s)} ${f(cy - rayOut * c)}`;
  });
  const waves = bars.map((h, i) => {
    const x = f(cx + (i - (bars.length - 1) / 2) * barGap);
    return `M${x} ${f(barsY - h)}V${f(barsY + h)}`;
  });
  return [arcPath(cx, cy, r), ...rays, ...waves].join("");
})();

/** The white line art. Strokes use currentColor. */
export function LogoGlyph({ strokeWidth = LOGO.stroke }: { strokeWidth?: number }) {
  return <path d={GLYPH_PATH} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />;
}

/** The icon's yellow → orange fill. */
export function LogoGradientStops() {
  return (
    <>
      <stop offset="0" stopColor="#FFD21A" />
      <stop offset="0.28" stopColor="#FFC400" />
      <stop offset="0.64" stopColor="#FF9C00" />
      <stop offset="1" stopColor="#FF7A00" />
    </>
  );
}

type LogoMarkProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  size?: number;
  /** Unique per page: SVG gradient ids are document-global. */
  gradientId?: string;
};

/** The full app icon: gradient squircle + white glyph. */
export function LogoMark({ size = 32, gradientId = "wm-logo", ...props }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <LogoGradientStops />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="22.5" fill={`url(#${gradientId})`} />
      <g color="#FFFFFF">
        <LogoGlyph />
      </g>
    </svg>
  );
}
