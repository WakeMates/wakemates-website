"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { Bell, Music } from "@/components/ui/icons";
import { Wave } from "@/components/ui/wave";

const MESSAGES = [
  {
    initials: "JL",
    name: "Jordan Lee",
    dur: "0:08",
    color: "var(--orange)",
    text: "Come on, get up! Leg day waits for no one. Let's go!",
  },
  {
    initials: "SR",
    name: "Sam Rivera",
    dur: "0:11",
    color: "var(--lavender)",
    text: "Good morning sunshine! Brunch in an hour, don't you dare be late!",
  },
] as const;

/** 12s loop: 3s jingle, 5s for the first message, 4s for the second. */
function phaseOf(tick: number) {
  const c = tick % 12;
  return c < 3 ? "jingle" : c < 8 ? 0 : 1;
}

const pop = {
  initial: { y: 18, opacity: 0, scale: 0.94 },
  animate: { y: 0, opacity: 1, scale: 1 },
  transition: { type: "spring", bounce: 0.4, duration: 0.7 },
} as const;

/** The ringing-alarm screen inside the hero phone. */
export function AlarmScreen() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const phase = phaseOf(tick);

  return (
    <div className="sunrise-screen relative flex h-full w-full flex-col items-center overflow-hidden rounded-[42px] px-5 pt-[54px] pb-[22px]">
      <div aria-hidden="true" className="absolute top-3 left-1/2 -ml-[46px] h-[26px] w-[92px] rounded-full bg-plum" />

      <span className="inline-flex h-[30px] items-center gap-1.5 rounded-full bg-white/55 px-3 text-[13px] font-semibold">
        <Bell size={14} />
        Morning gym
      </span>

      <div className="mt-[26px] flex items-baseline gap-1 font-display font-bold tracking-[-0.04em]">
        <span className="text-[76px] leading-none">6:30</span>
        <span className="text-[28px] tabular-nums opacity-70">:{String(tick % 60).padStart(2, "0")}</span>
      </div>
      <span className="mt-0.5 text-base font-semibold">AM</span>

      <div className="mt-[26px] flex min-h-[196px] w-full items-center justify-center">
        {phase === "jingle" ? (
          <motion.div key="jingle" {...pop} className="flex flex-col items-center gap-3.5">
            <div className="relative flex h-[84px] w-[84px] items-center justify-center rounded-full bg-white/55 text-plum">
              <span className="pulse-ring text-white/90" />
              <span className="pulse-ring text-white/90 [animation-delay:-1.1s]" />
              <Music size={34} />
            </div>
            <span className="text-base font-semibold">Playing jingle…</span>
            <span className="text-[13px] font-medium">2 wake-up messages waiting</span>
          </motion.div>
        ) : (
          <MessageCard key={phase} index={phase} />
        )}
      </div>

      <div className="mt-auto flex w-full flex-col gap-2.5">
        <button
          type="button"
          className="h-[52px] cursor-pointer rounded-full bg-white/55 text-[15px] font-semibold text-plum"
        >
          Snooze
        </button>
        <button
          type="button"
          className="h-14 cursor-pointer rounded-full bg-white text-base font-bold text-plum shadow-[0_10px_24px_-10px_rgba(62,44,65,0.35)]"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

function MessageCard({ index }: { index: 0 | 1 }) {
  const m = MESSAGES[index];
  return (
    <motion.div
      {...pop}
      className="flex w-full flex-col gap-3 rounded-3xl bg-white/72 p-4 shadow-[0_10px_30px_-12px_rgba(62,44,65,0.25)]"
    >
      <div className="flex items-center gap-2.5">
        <Avatar initials={m.initials} size={38} color={m.color} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-sm font-bold">{m.name}</span>
          <span className="text-xs text-plum-2">Voice message · {m.dur}</span>
        </div>
        <span className="text-[11px] font-bold text-plum-2">{index + 1} of 2</span>
      </div>
      <Wave bars={26} seed={0.3} max={32} min={6} className="h-[34px] text-plum" />
      <p className="m-0 text-sm leading-[1.45] font-medium">“{m.text}”</p>
    </motion.div>
  );
}
