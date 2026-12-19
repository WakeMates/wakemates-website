"use client";

import { Fragment, useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { AlarmScreen } from "@/components/hero/alarm-screen";
import { Avatar } from "@/components/ui/avatar";
import { ArrowRight, Flame, Play } from "@/components/ui/icons";
import { arcPath, LOGO, RAY_ANGLES } from "@/components/ui/logo";
import { Wave } from "@/components/ui/wave";
import { EASE } from "@/lib/motion";
import { usePrefersReducedMotion, useReducedMotionValue } from "@/lib/use-prefers-reduced-motion";

const HEADLINE = ["wake", "up", "to", "your", "mates,", "not", "a", "siren."];
/* Hero sun: the logo's sunrise, scaled up (same ray-to-arc proportions). */
const SUN = { cx: 50, cy: 53, r: 20 };
const SUN_K = SUN.r / LOGO.r;
const SUN_RAY_IN = LOGO.rayIn * SUN_K;
const SUN_RAY_OUT = LOGO.rayOut * SUN_K;

const fadeUp = (i: number) => ({
  initial: { y: 24, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.9, ease: EASE, delay: 0.55 + i * 0.1 },
});

const bubble = (i: number) => ({
  initial: { scale: 0.4, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { type: "spring" as const, bounce: 0.5, duration: 0.8, delay: 1.3 + i * 0.2 },
});

/** Scroll-linked vertical offset: `factor` × hero height across the hero's scroll range. */
function useParallax(
  progress: MotionValue<number>,
  height: MotionValue<number>,
  reduce: MotionValue<number>,
  factor: number,
) {
  return useTransform([progress, height, reduce], ([p, h, r]: number[]) => (r ? 0 : p * h * factor));
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const reduceValue = useReducedMotionValue();

  const heroHeight = useMotionValue(0);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => heroHeight.set(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [heroHeight]);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const sunY = useParallax(scrollYProgress, heroHeight, reduceValue, 0.35);
  const phoneY = useParallax(scrollYProgress, heroHeight, reduceValue, -0.08);

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const hero = e.currentTarget;
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    hero.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    hero.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    if (!reduce && e.pointerType === "mouse" && tiltRef.current) {
      tiltRef.current.style.transform = `perspective(1200px) rotateY(${((x - 0.5) * 12).toFixed(2)}deg) rotateX(${((0.5 - y) * 8).toFixed(2)}deg)`;
    }
  }

  function onPointerLeave() {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  }

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="band relative overflow-hidden bg-[linear-gradient(180deg,var(--cream)_0%,var(--tint)_34%,var(--peach)_72%,var(--orange)_100%)] pt-[72px]"
      style={{ "--mx": "70%", "--my": "40%" } as CSSProperties}
    >
      {/* Cursor-following warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--mx)_var(--my),rgba(255,214,0,0.32),transparent_60%)]"
      />

      {/* Rising sun behind everything */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -ml-[550px] w-[1100px]"
        style={{ y: sunY }}
      >
        <motion.div initial={{ y: 260 }} animate={{ y: 0 }} transition={{ duration: 2, ease: EASE }}>
          <svg viewBox="0 0 100 56" width="1100" height="616" className="block overflow-visible">
            <defs>
              <radialGradient id="hero-sun-glow" cx="50%" cy="100%" r="50%">
                <stop offset="0" stopColor="#FFE48F" stopOpacity="0.75" />
                <stop offset="1" stopColor="#FFE48F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx={SUN.cx} cy={SUN.cy} rx="44" ry="36" fill="url(#hero-sun-glow)" />
            <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth={3}>
              <motion.path
                d={arcPath(SUN.cx, SUN.cy, SUN.r)}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 1.3, ease: EASE, delay: 0.35 }}
              />
              {RAY_ANGLES.map((angle, i) => (
                <g key={angle} transform={`rotate(${angle} ${SUN.cx} ${SUN.cy})`}>
                  <g className="breathe" style={{ animationDelay: `${-Math.abs(angle) / 37.5}s` }}>
                    <motion.path
                      d={`M${SUN.cx} ${SUN.cy - SUN_RAY_IN} V${SUN.cy - SUN_RAY_OUT}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.55 }}
                      transition={{ duration: 0.7, ease: EASE, delay: 1 + Math.abs(i - 3) * 0.08 }}
                    />
                  </g>
                </g>
              ))}
            </g>
          </svg>
        </motion.div>
      </motion.div>

      <div className="wrap relative grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] items-center gap-10 pb-[120px]">
        {/* Copy */}
        <div className="flex min-w-0 flex-col items-start gap-7">
          <motion.span className="badge" {...fadeUp(0)}>
            <span className="glow-dot h-2 w-2 rounded-full bg-orange" />
            sunvo · the social alarm clock
          </motion.span>

          <h1 className="display m-0 flex flex-wrap gap-x-[0.22em] text-[clamp(52px,7.4vw,108px)] leading-[0.92]">
            {HEADLINE.map((word, i) => (
              <Fragment key={word}>
                <motion.span
                  className="relative inline-block"
                  initial={{ y: 80, opacity: 0, filter: "blur(12px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.06 }}
                >
                  {word}
                  {word === "mates," && <Swoosh />}
                </motion.span>{" "}
              </Fragment>
            ))}
          </h1>

          <motion.p className="m-0 max-w-[520px] text-[19px] leading-[1.55] text-pretty" {...fadeUp(1)}>
            Your friends leave voice notes on your alarm. The moment it goes off, you hear them instead of a
            beep. Start every morning with your squad, and with a smile.
          </motion.p>

          <motion.div className="flex flex-wrap gap-3" {...fadeUp(2)}>
            <a className="btn btn-primary" href="#waitlist">
              Join the waitlist
              <ArrowRight className="arrow" />
            </a>
            <a className="btn btn-outline" href="#how">
              <Play />
              See how it works
            </a>
          </motion.div>
        </div>

        {/* Phone */}
        <motion.div
          className="relative flex min-h-[680px] min-w-0 items-center justify-center"
          style={{ y: phoneY }}
        >
          <div ref={tiltRef} className="transition-transform duration-600 ease-brand">
            <motion.div
              className="relative h-[640px] w-[310px] max-w-full rounded-[52px] bg-plum p-2.5 shadow-[0_50px_100px_-30px_rgba(62,44,65,0.55),inset_0_0_0_1px_rgba(255,255,255,0.12)]"
              initial={{ y: 140, rotate: 9, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.3, duration: 1.4, delay: 0.3 }}
            >
              <AlarmScreen />
            </motion.div>
          </div>

          <motion.div className="chip absolute top-24 left-0" {...bubble(0)}>
            <div className="float-a card flex items-center gap-2.5 rounded-[20px] px-3.5 py-3">
              <Avatar initials="SR" size={36} color="var(--lavender)" />
              <div className="flex flex-col gap-1.5">
                <span className="text-[13px] font-bold">Sam left you a note</span>
                <Wave bars={12} seed={1.1} max={16} min={4} className="h-4 text-orange" />
              </div>
            </div>
          </motion.div>

          <motion.div className="chip absolute top-[230px] right-0" {...bubble(1)}>
            <div className="float-b card flex items-center gap-2.5 rounded-[20px] px-4 py-3">
              <span className="relative inline-flex h-2.5 w-2.5">
                <span className="pulse-ring text-success" />
                <span className="h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              <span className="text-[13px] font-bold">Jordan is up · 6:31</span>
            </div>
          </motion.div>

          <motion.div className="chip absolute bottom-[120px] left-6" {...bubble(2)}>
            <div className="float-c card flex items-center gap-2.5 rounded-[20px] px-4 py-3">
              <Flame className="text-orange" />
              <span className="text-[13px] font-bold">squad streak · 12 days</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Swoosh() {
  return (
    <svg
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute bottom-[-0.1em] left-0 h-[0.22em] w-[calc(100%-0.3em)] overflow-visible"
    >
      <motion.path
        d="M3 14 C 50 4, 120 2, 197 10"
        fill="none"
        stroke="#FF9C00"
        strokeWidth={7}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
      />
    </svg>
  );
}
