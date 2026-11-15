import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type WaveProps = {
  /** Number of bars. */
  bars: number;
  /** Shapes the bar pattern so each waveform looks different. */
  seed: number;
  max: number;
  min: number;
  className?: string;
  style?: CSSProperties;
};

/** A deterministic, animated voice-note waveform (same output on server and client). */
export function Wave({ bars, seed, max, min, className, style }: WaveProps) {
  return (
    <div aria-hidden="true" className={cn("wave", className)} style={style}>
      {Array.from({ length: bars }, (_, i) => {
        const v = Math.abs(Math.sin(i * 1.7 + seed) * 0.6 + Math.sin(i * 0.45 + seed * 2) * 0.4);
        return (
          <span
            key={i}
            style={{
              height: Math.round(min + v * (max - min)),
              animationDelay: `-${((i * 0.13 + seed) % 1.1).toFixed(2)}s`,
            }}
          />
        );
      })}
    </div>
  );
}
