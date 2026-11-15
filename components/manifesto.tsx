"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Moon } from "@/components/ui/icons";
import { clamp01 } from "@/lib/utils";
import { useReducedMotionValue } from "@/lib/use-prefers-reduced-motion";

const SEGMENTS: Array<{ text: string; color?: string }> = [
  { text: "waking up shouldn't be a solo mission." },
  { text: "wakemates", color: "var(--sun)" },
  { text: "turns your alarm into a moment with your people: connection, laughter, a little push." },
  { text: "no more generic beeps.", color: "var(--lavender)" },
  { text: "it's not just an app; it's a better way to" },
  { text: "begin.", color: "var(--orange)" },
];

const WORDS = SEGMENTS.flatMap(({ text, color }) => text.split(/\s+/).map((word) => ({ word, color })));

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionValue();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end center"] });
  // With reduced motion, show every word fully lit.
  const progress = useTransform([scrollYProgress, reduce], ([p, r]: number[]) => (r ? 1 : p));

  return (
    <section id="manifesto" ref={ref} className="band relative overflow-hidden bg-twilight py-40 text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(1.5px 1.5px at 12% 20%, rgba(255,248,241,.7), transparent)",
            "radial-gradient(1px 1px at 32% 70%, rgba(255,248,241,.5), transparent)",
            "radial-gradient(1.5px 1.5px at 58% 30%, rgba(255,248,241,.6), transparent)",
            "radial-gradient(1px 1px at 78% 62%, rgba(255,248,241,.5), transparent)",
            "radial-gradient(1.5px 1.5px at 90% 18%, rgba(255,248,241,.7), transparent)",
            "radial-gradient(1px 1px at 44% 88%, rgba(255,248,241,.4), transparent)",
          ].join(","),
        }}
      />
      <div className="relative mx-auto flex max-w-[1080px] flex-col gap-9">
        <span className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-lavender uppercase">
          <Moon size={16} />
          before the alarm
        </span>
        <p className="m-0 font-display text-[clamp(32px,4.4vw,62px)] leading-[1.12] font-bold tracking-[-0.03em] text-pretty">
          {WORDS.map(({ word, color }, i) => (
            <Fragment key={i}>
              <Word progress={progress} index={i} total={WORDS.length} color={color}>
                {word}
              </Word>{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

/** Each word lights up (and unblurs) in reading order as the section scrolls through. */
function Word({
  progress,
  index,
  total,
  color,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  color?: string;
  children: string;
}) {
  const local = useTransform(progress, (p) => clamp01(clamp01(p / 0.8) * (total + 4) - index));
  const opacity = useTransform(local, (l) => 0.18 + 0.82 * l);
  const filter = useTransform(local, (l) => (l < 1 ? `blur(${((1 - l) * 2).toFixed(2)}px)` : "none"));

  return (
    <motion.span className="inline-block" style={{ opacity, filter, color }}>
      {children}
    </motion.span>
  );
}
