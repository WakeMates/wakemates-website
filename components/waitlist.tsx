"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "@/components/ui/icons";
import { reveal } from "@/lib/motion";
import { clamp01 } from "@/lib/utils";
import { useReducedMotionValue } from "@/lib/use-prefers-reduced-motion";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RAY_ANGLES = [-72, -36, 0, 36, 72];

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
  const sunY = useTransform(eased, (e) => (1 - e) * 320);
  const sunScale = useTransform(eased, (e) => 0.85 + 0.15 * e);
  const raysRotate = useTransform(eased, (e) => -25 + 25 * e);
  const raysScale = useTransform(eased, (e) => 0.6 + 0.4 * e);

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
      className="band relative overflow-hidden bg-[linear-gradient(180deg,var(--twilight)_0%,var(--dusk)_30%,var(--coral)_72%,var(--peach)_100%)] pt-[140px] text-cream"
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
          className="card waitlist flex w-full max-w-[560px] flex-wrap gap-2 rounded-full p-2 text-plum"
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
            className="input w-auto min-w-0 flex-[1_1_200px]"
          />
          <motion.button
            type="submit"
            className="btn btn-primary flex-none"
            animate={status.kind === "joined" ? { scale: [1, 1.08, 1] } : undefined}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span>{status.kind === "joined" ? "You're on the list" : "Join waitlist"}</span>
            <ArrowRight className="arrow" />
          </motion.button>
        </motion.form>
        <motion.span id="form-note" aria-live="polite" className="min-h-[1.5em] text-sm" {...reveal}>
          {note}
        </motion.span>
      </div>

      {/* The sun rises as you scroll to the bottom of the page. */}
      <div aria-hidden="true" className="pointer-events-none relative mt-10 h-[360px]">
        <motion.div
          className="absolute bottom-0 left-1/2 -ml-[450px] h-[504px] w-[900px]"
          style={{ y: sunY, scale: sunScale }}
        >
          {/* Rays pivot around the sun's center: (50, 54) in viewBox units = (450px, 486px). */}
          <motion.div
            className="absolute inset-0"
            style={{ rotate: raysRotate, scale: raysScale, transformOrigin: "450px 486px" }}
          >
            <svg viewBox="0 0 100 56" width="900" height="504" className="block overflow-visible">
              {RAY_ANGLES.map((angle) => (
                <g key={angle} transform={`rotate(${angle} 50 54)`}>
                  <polygon points="47.4,30 52.6,30 50,4" fill="#3E2C41" />
                </g>
              ))}
            </svg>
          </motion.div>
          <svg viewBox="0 0 100 56" width="900" height="504" className="absolute inset-0 block overflow-visible">
            <path d="M28 56 A22 22 0 0 1 72 56 Z" fill="#FFD97A" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
