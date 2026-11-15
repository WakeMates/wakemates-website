"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "@/components/ui/icons";
import { arcPath, LOGO, RAY_ANGLES } from "@/components/ui/logo";
import { reveal } from "@/lib/motion";
import { clamp01 } from "@/lib/utils";
import { useReducedMotionValue } from "@/lib/use-prefers-reduced-motion";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/*
 * Closing art: the app icon's glyph, large. viewBox units → px at 6.6px/unit.
 * The sun sits on a horizon at y = 48 and rises out of it; the waveform sits below.
 * The viewBox starts just above the ray tips (y = 6) so the art never paints
 * above its own box, i.e. never behind the form or the note.
 */
const ART = { unit: 6.6, top: 6, bottom: 86, cx: 50, cy: 48 };
const BARS_Y = ART.cy + (LOGO.barsY - LOGO.cy);
/** Horizontal size in px. */
const px = (u: number) => u * ART.unit;
/** Vertical position in px from the top of the art box. */
const py = (u: number) => (u - ART.top) * ART.unit;
const ART_W = px(100); // 660
const ART_H = py(ART.bottom); // 528; keep in sync with the container height classes below

type Status = { kind: "idle" } | { kind: "error" } | { kind: "joined"; email: string };

export function Waitlist() {
  const ref = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const reduce = useReducedMotionValue();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  // Ease-out on scroll progress; with reduced motion the sun is simply up.
  const eased = useTransform([scrollYProgress, reduce], ([p, r]: number[]) =>
    r ? 1 : 1 - Math.pow(1 - clamp01(p), 2),
  );
  const sunY = useTransform(eased, (e) => (1 - e) * 260);
  const raysRotate = useTransform(eased, (e) => -25 + 25 * e);
  const raysScale = useTransform(eased, (e) => 0.6 + 0.4 * e);
  const barsScale = useTransform(eased, (e) => 0.15 + 0.85 * e);

  // TODO: send the email to your signup provider (e.g. a server action or /api route).
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email")?.toString().trim() ?? "";
    if (!EMAIL_RE.test(email)) {
      setStatus({ kind: "error" });
      inputRef.current?.focus();
      return;
    }
    setStatus({ kind: "joined", email });
  }

  const note =
    status.kind === "error"
      ? "Enter an email address like you@email.com."
      : status.kind === "joined"
        ? `Thanks! We'll email ${status.email} when WakeMates is ready.`
        : "Free to join · iPhone first";

  return (
    <section
      id="waitlist"
      ref={ref}
      className="band relative overflow-hidden bg-[linear-gradient(180deg,var(--twilight)_0%,var(--dusk)_26%,var(--coral)_56%,var(--orange)_78%,var(--amber)_100%)] pt-[140px] text-cream"
    >
      <div className="relative z-[2] mx-auto flex max-w-[760px] flex-col items-center gap-7 text-center">
        <motion.h2 className="display m-0 text-[clamp(48px,7vw,104px)] leading-[0.92]" {...reveal}>
          never wake up alone again.
        </motion.h2>
        <motion.p className="m-0 max-w-[520px] text-[19px] leading-[1.55]" {...reveal}>
          Turn your alarm into a morning ritual with your squad. Get on the list and we&apos;ll let you know the
          moment WakeMates is ready.
        </motion.p>
        <motion.form
          noValidate
          onSubmit={onSubmit}
          className="card waitlist flex w-full max-w-[560px] items-center gap-2 rounded-full p-2 text-plum"
          {...reveal}
        >
          <label htmlFor="wm-email" className="sr-only">
            Email address
          </label>
          <input
            ref={inputRef}
            id="wm-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            aria-invalid={status.kind === "error" || undefined}
            aria-describedby="form-note"
            className="input w-auto min-w-0 flex-1 max-[440px]:px-4"
          />
          <motion.button
            type="submit"
            className="btn btn-primary flex-none max-[440px]:px-4"
            animate={status.kind === "joined" ? { scale: [1, 1.08, 1] } : undefined}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* Short label on narrow screens so the field and button always share one row. */}
            <span className="max-[440px]:hidden">{status.kind === "joined" ? "You're on the list" : "Join waitlist"}</span>
            <span className="hidden max-[440px]:inline">{status.kind === "joined" ? "Joined" : "Join"}</span>
            <ArrowRight className="arrow" />
          </motion.button>
        </motion.form>
        <motion.span id="form-note" aria-live="polite" className="min-h-[1.5em] text-sm" {...reveal}>
          {note}
        </motion.span>
      </div>

      {/* The logo assembles as you reach the end: the sun rises over a live waveform. */}
      {/* Height = ART_H (528px), or ×0.6 on small screens. overflow-y-clip keeps it out of the text above. */}
      <div aria-hidden="true" className="pointer-events-none relative mt-12 h-[528px] overflow-y-clip max-sm:h-[317px]">
        <div
          className="absolute bottom-0 left-1/2 origin-bottom max-sm:scale-[0.6]"
          style={{ width: ART_W, height: ART_H, marginLeft: -ART_W / 2 }}
        >
          {/* Everything above the horizon; the sun is clipped until it rises. */}
          <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: py(ART.cy + LOGO.stroke / 2) }}>
            <motion.div className="absolute inset-0" style={{ y: sunY }}>
              <motion.div
                className="absolute inset-0"
                style={{
                  rotate: raysRotate,
                  scale: raysScale,
                  transformOrigin: `${px(ART.cx)}px ${py(ART.cy)}px`,
                }}
              >
                <SunSvg>
                  {RAY_ANGLES.map((a) => (
                    <line
                      key={a}
                      x1={ART.cx}
                      y1={ART.cy - LOGO.rayIn}
                      x2={ART.cx}
                      y2={ART.cy - LOGO.rayOut}
                      transform={`rotate(${a} ${ART.cx} ${ART.cy})`}
                    />
                  ))}
                </SunSvg>
              </motion.div>
              <SunSvg>
                <path d={arcPath(ART.cx, ART.cy, LOGO.r)} />
              </SunSvg>
            </motion.div>
          </div>

          <motion.div
            className="absolute inset-0"
            style={{ scaleY: barsScale, transformOrigin: `50% ${py(BARS_Y)}px` }}
          >
            <SunSvg>
              {LOGO.bars.map((h, i) => {
                const x = ART.cx + (i - (LOGO.bars.length - 1) / 2) * LOGO.barGap;
                return (
                  <line
                    key={i}
                    className="eq"
                    style={{ animationDelay: `${-(i * 0.17).toFixed(2)}s` }}
                    x1={x}
                    y1={BARS_Y - h}
                    x2={x}
                    y2={BARS_Y + h}
                  />
                );
              })}
            </SunSvg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SunSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox={`0 ${ART.top} 100 ${ART.bottom - ART.top}`}
      width={ART_W}
      height={ART_H}
      className="absolute top-0 left-0 block overflow-visible"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth={LOGO.stroke}
      strokeLinecap="round"
    >
      {children}
    </svg>
  );
}
