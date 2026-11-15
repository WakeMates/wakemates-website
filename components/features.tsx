"use client";

import { useEffect, useRef, type ReactNode, type Ref } from "react";
import {
  animate,
  motion,
  stagger,
  useInView,
  useMotionValue,
  useTransform,
  type Variants,
} from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { Check, Flame, Mic, Users } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/logo";
import { Wave } from "@/components/ui/wave";
import { EASE, reveal } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const grid: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.12) } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 80, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.1, ease: EASE } },
};

export function Features() {
  return (
    <section id="features" className="band bg-cream pt-10 pb-[140px]">
      <div className="wrap flex flex-col gap-12">
        <motion.div className="flex flex-wrap items-end justify-between gap-6" {...reveal}>
          <h2 className="display m-0 text-[clamp(48px,6.4vw,96px)] leading-[0.92]">
            wake up
            <br />
            different.
          </h2>
          <p className="lead max-w-[380px]">
            Mornings are better when they&apos;re shared. Here&apos;s what makes WakeMates more than an alarm.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-5"
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <FeatureCard
            icon={<Mic />}
            title="audio notes"
            className="bg-[linear-gradient(160deg,var(--white)_40%,var(--tint)_100%)]"
            text="Your friends' voices instead of a siren. Every note plays the moment your alarm rings, so mornings feel shared and personal."
          >
            <AudioNotesArt />
          </FeatureCard>
          <FeatureCard
            icon={<Users />}
            title="stay synced"
            text="See who in your circle is up and whose alarm is next. Your morning feed is your friends, not the news."
          >
            <OrbitArt />
          </FeatureCard>
          <StreakCard />
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  text,
  className,
  children,
  cardRef,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  className?: string;
  children: ReactNode;
  cardRef?: Ref<HTMLElement>;
}) {
  return (
    <motion.article
      ref={cardRef}
      variants={card}
      className={cn("card lift flex min-h-[460px] flex-col gap-6 p-8", className)}
    >
      {children}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <span className="feat-icon">{icon}</span>
          <h3 className="feat-title">{title}</h3>
        </div>
        <p className="feat-text">{text}</p>
      </div>
    </motion.article>
  );
}

/* ---------- Card art ---------- */

function AudioNotesArt() {
  return (
    <div className="flex flex-1 flex-col justify-center gap-3">
      {/* Staggered, but the same width: the first shifts left, the second right. */}
      <div className="mr-7 flex items-center gap-3 rounded-[20px] border border-line bg-cream p-3.5">
        <Avatar initials="JL" size={40} color="var(--orange)" />
        <Wave bars={30} seed={1.9} max={34} min={6} className="h-9 flex-1 overflow-hidden text-orange" />
        <span className="text-xs font-bold text-mauve">0:08</span>
      </div>
      <div className="ml-7 flex items-center gap-3 rounded-[20px] border border-line bg-cream p-3.5">
        <Avatar initials="SR" size={40} color="var(--lavender)" />
        <Wave bars={24} seed={3.1} max={30} min={6} className="h-9 flex-1 overflow-hidden text-lavender" />
        <span className="text-xs font-bold text-mauve">0:11</span>
      </div>
    </div>
  );
}

const orbit: Variants = {
  out: {},
  in: { transition: { delayChildren: stagger(0.15, { startDelay: 0.5 }) } },
};

const orbitItem: Variants = {
  out: { scale: 0, opacity: 0 },
  in: { scale: 1, opacity: 1, transition: { type: "spring", bounce: 0.5, duration: 0.8 } },
};

function OnlineAvatar({ initials, color, online }: { initials: string; color: string; online: boolean }) {
  return (
    <Avatar initials={initials} size={52} color={color} className="relative border-[3px] border-white">
      <span
        className={cn(
          "absolute -right-0.5 -bottom-0.5 h-4 w-4 rounded-full border-[3px] border-white",
          online ? "bg-success" : "bg-line",
        )}
      />
    </Avatar>
  );
}

function OrbitArt() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <motion.div
        className="relative h-60 w-60"
        variants={orbit}
        initial="out"
        whileInView="in"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div aria-hidden="true" className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-line" />
        <div aria-hidden="true" className="absolute inset-[52px] rounded-full border-[1.5px] border-dashed border-line" />
        <div className="absolute top-1/2 left-1/2 -mt-[38px] -ml-[38px] rounded-[18px] shadow-[0_0_0_12px_rgba(255,196,0,0.18),0_14px_30px_-10px_rgba(255,138,0,0.6)]">
          <LogoMark size={76} gradientId="wm-logo-orbit" className="block" />
        </div>
        <motion.div variants={orbitItem} className="absolute -top-1.5 left-1/2 -ml-[26px]">
          <OnlineAvatar initials="JL" color="var(--orange)" online />
        </motion.div>
        <motion.div variants={orbitItem} className="absolute top-[140px] -right-2.5">
          <OnlineAvatar initials="SR" color="var(--lavender)" online />
        </motion.div>
        <motion.div variants={orbitItem} className="absolute top-[120px] -left-1.5">
          <OnlineAvatar initials="MK" color="var(--peach)" online={false} />
        </motion.div>
        <motion.div variants={orbitItem} className="absolute -bottom-3.5 left-[66px]">
          <span className="badge bg-white shadow-[0_8px_20px_-10px_rgba(62,44,65,0.3)]">
            <span className="glow-dot h-2 w-2 rounded-full bg-success" />2 mates are up
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

const STREAK = 12;
const WEEK = ["M", "T", "W", "T", "F", "S", "S"];

function StreakCard() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = usePrefersReducedMotion();

  const count = useMotionValue(STREAK);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(count, [0, STREAK], { duration: 1.4, ease: EASE });
    return () => controls.stop();
  }, [inView, reduce, count]);

  return (
    <FeatureCard
      cardRef={ref}
      icon={<Flame />}
      title="fire streaks"
      className="bg-[linear-gradient(200deg,var(--white)_40%,#FFF3D6_100%)]"
      text="Wake up, react, keep it going. Group streaks give your squad a reason to get up together, every day."
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-[22px]">
        <div className="flex items-center gap-2.5">
          <motion.span
            className="inline-flex"
            animate={inView ? { scale: [1, 1.12, 1], rotate: [0, -4, 0] } : undefined}
            transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
          >
            <Flame size={54} className="fill-butter text-orange" />
          </motion.span>
          <motion.span
            className="font-display text-[88px] leading-none font-extrabold tracking-[-0.05em] tabular-nums"
          >
            {rounded}
          </motion.span>
        </div>
        <span className="-mt-3 text-sm font-semibold text-mauve">day squad streak</span>
        <div className="flex flex-wrap justify-center gap-2">
          {WEEK.map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <motion.span
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-orange"
                animate={inView ? { scale: [0, 1.25, 1], opacity: [0, 1, 1] } : undefined}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 + i * 0.09 }}
              >
                <Check size={16} className="stroke-3" />
              </motion.span>
              <span className="text-xs font-semibold text-mauve">{day}</span>
            </div>
          ))}
        </div>
      </div>
    </FeatureCard>
  );
}
