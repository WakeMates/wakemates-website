"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion, stagger, type Variants } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { Plus } from "@/components/ui/icons";
import { Wave } from "@/components/ui/wave";
import { cn } from "@/lib/utils";
import { EASE, reveal } from "@/lib/motion";

const AUTOPLAY_MS = 6000;

const STEPS = [
  {
    label: "set your alarm",
    title: "set your alarm.",
    body: "Pick an exact time, give it a name, choose the days it repeats. Your alarms show up for your mates, so they know when you're getting up.",
    hint: "Try the switches on the phone.",
    Phone: SetAlarmPhone,
  },
  {
    label: "mates leave a note",
    title: "mates leave a note.",
    body: "Open the Mates tab, pick a friend's alarm, tap the mic and record. Your message waits quietly on their alarm until it goes off.",
    Phone: RecordPhone,
  },
  {
    label: "wake up to them",
    title: "wake up to them.",
    body: "A short jingle, then your mates' messages, one after another. They play once and then clear, so tomorrow brings new ones.",
    Phone: WakePhone,
  },
];

const panel: Variants = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.07) } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 36, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

export function HowItWorks() {
  const [current, setCurrent] = useState(0);
  // Once someone picks a tab themselves, stop auto-advancing.
  const [hold, setHold] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % STEPS.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [hold]);

  function select(i: number, focus = false) {
    setHold(true);
    setCurrent(i);
    if (focus) tabRefs.current[i]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : STEPS.length - 1)) % STEPS.length;
    select(next, true);
  }

  return (
    <section id="how" className="band bg-cream py-32">
      <div className="wrap flex flex-col gap-14">
        <motion.div className="flex flex-col items-start gap-5" {...reveal}>
          <span className="badge">how it works</span>
          <h2 className="display m-0 max-w-[820px] text-[clamp(40px,5vw,72px)] leading-[0.98]">
            three taps between you and a better morning.
          </h2>
          <div className="tabs-list" role="tablist" aria-label="How it works">
            {STEPS.map((step, i) => {
              const on = i === current;
              return (
                <button
                  key={step.label}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${i}`}
                  aria-controls={`panel-${i}`}
                  aria-selected={on}
                  tabIndex={on ? 0 : -1}
                  className="tab-trig"
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span className="tab-num">{String(i + 1).padStart(2, "0")}</span>
                  {step.label}
                  <span className={cn("tab-bar", on && !hold && "run")} />
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="card overflow-hidden rounded-[40px] bg-tint p-[clamp(24px,4vw,56px)]">
          {STEPS.map(({ label, title, body, hint, Phone }, i) => {
            const on = i === current;
            return (
              <motion.div
                key={label}
                role="tabpanel"
                id={`panel-${i}`}
                aria-labelledby={`tab-${i}`}
                hidden={!on}
                variants={panel}
                initial={false}
                animate={on ? "show" : "hidden"}
                className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-12"
              >
                <div className="flex max-w-[460px] min-w-0 flex-col gap-[18px]">
                  <motion.span variants={item} className="big-num">
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>
                  <motion.h3 variants={item} className="h3">
                    {title}
                  </motion.h3>
                  <motion.p variants={item} className="lead">
                    {body}
                  </motion.p>
                  {hint && (
                    <motion.p variants={item} className="m-0 text-sm text-mauve">
                      {hint}
                    </motion.p>
                  )}
                </div>
                <div className="flex min-w-0 justify-center">
                  <motion.div variants={item} className="phone h-[560px] w-80 max-w-full">
                    <Phone />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Phone mockups ---------- */

const ALARMS = [
  { time: "6:30", label: "Morning gym" },
  { time: "8:15", label: "Weekend run" },
  { time: "10:00", label: "Weekend sleep in" },
];

function SetAlarmPhone() {
  const [enabled, setEnabled] = useState([true, true, false]);
  const active = enabled.filter(Boolean).length;

  return (
    <div className="phone-screen flex flex-col bg-cream">
      <div className="flex items-center justify-between bg-linear-135 from-peach to-orange px-5 pt-[52px] pb-[18px]">
        <div className="flex flex-col">
          <span className="text-[22px] font-bold tracking-[-0.02em]">Rise and Shine,</span>
          <span className="-mt-0.5 text-[26px] font-bold tracking-[-0.03em]">Maya</span>
          <span className="mt-0.5 text-[13px]">
            {active > 0 ? `${active} alarm${active !== 1 ? "s" : ""} active` : "No active alarms"}
          </span>
        </div>
        <button
          type="button"
          aria-label="Add alarm"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-cream text-plum"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="px-5 py-1">
        {ALARMS.map((alarm, i) => (
          <div
            key={alarm.label}
            className={cn(
              "flex items-center justify-between gap-3 py-4",
              i < ALARMS.length - 1 && "border-b-2 border-line",
            )}
          >
            <div className={cn("transition-colors", !enabled[i] && "text-mauve")}>
              <div className="flex items-baseline gap-1">
                <span className="text-[38px] leading-none font-light tracking-[-0.03em]">{alarm.time}</span>
                <span className="text-[15px] font-medium">AM</span>
              </div>
              <span className="text-sm">{alarm.label}</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={enabled[i]}
              aria-label={`${alarm.label} alarm`}
              className="switch"
              onClick={() => setEnabled((prev) => prev.map((v, j) => (j === i ? !v : v)))}
            >
              <span className="thumb" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecordPhone() {
  return (
    <div className="phone-screen flex flex-col items-center gap-3.5 bg-cream px-[22px] pt-14 pb-7">
      <span className="text-[17px] font-bold">Voice Message</span>
      <Avatar initials="JL" size={72} color="var(--peach)" className="mt-2.5 text-[22px]" />
      <span className="text-[13px] text-mauve">Recording for</span>
      <span className="-mt-2 text-[22px] font-bold tracking-[-0.02em]">Jordan Lee</span>
      <span className="inline-flex h-[30px] items-center rounded-full border border-line bg-tint px-3 text-[13px] font-semibold">
        6:15 AM · Morning workout
      </span>
      <Wave bars={22} seed={2.2} max={52} min={8} className="mt-2 h-[54px] text-orange" />
      <RecordingTimer />
      <button
        type="button"
        aria-label="Stop recording"
        className="relative mt-auto flex h-[84px] w-[84px] cursor-pointer items-center justify-center rounded-full bg-error text-error"
      >
        <span className="pulse-ring" />
        <span className="pulse-ring [animation-delay:-1.1s]" />
        <span className="h-[26px] w-[26px] rounded-[7px] bg-plum" />
      </button>
      <span className="text-[13px] text-mauve">Recording… tap again to stop</span>
    </div>
  );
}

function RecordingTimer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => (s + 1) % 15), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-display text-[34px] font-bold tracking-[-0.02em] tabular-nums">
      00:{String(seconds).padStart(2, "0")}
    </span>
  );
}

function WakePhone() {
  return (
    <div className="phone-screen sunrise-screen flex flex-col gap-3 px-[18px] pt-14 pb-[22px]">
      <div className="flex flex-col items-center">
        <span className="font-display text-[64px] leading-none font-bold tracking-[-0.04em]">6:15</span>
        <span className="text-sm font-semibold">AM · Morning workout</span>
      </div>
      <div className="mt-2 flex flex-col gap-2.5 rounded-[22px] bg-white/72 p-3.5">
        <span className="text-sm font-bold">2 wake-up messages waiting</span>
        <span className="text-xs leading-[1.4] text-plum-2">
          From Jordan Lee, Sam Rivera. They play once, then clear.
        </span>
        <QueuedNote initials="JL" color="var(--orange)" dur="0:08" className="bg-white">
          <Wave bars={16} seed={0.7} max={20} min={4} className="h-[22px] flex-1 text-plum" />
        </QueuedNote>
        <QueuedNote initials="SR" color="var(--lavender)" dur="0:11" className="bg-white/60">
          <span className="h-[3px] flex-1 rounded-[3px] bg-plum/25" />
        </QueuedNote>
      </div>
      <button
        type="button"
        className="mt-auto h-[54px] cursor-pointer rounded-full bg-white text-base font-bold text-plum"
      >
        Dismiss
      </button>
    </div>
  );
}

function QueuedNote({
  initials,
  color,
  dur,
  className,
  children,
}: {
  initials: string;
  color: string;
  dur: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex items-center gap-2.5 rounded-2xl p-2.5", className)}>
      <Avatar initials={initials} size={32} color={color} className="text-[11px]" />
      {children}
      <span className="text-[11px] font-bold">{dur}</span>
    </div>
  );
}
