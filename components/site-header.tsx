"use client";

import { motion, useScroll } from "motion/react";
import { ArrowRight } from "@/components/ui/icons";
import { site } from "@/lib/site";

const RAY_ANGLES = [-72, -36, 0, 36, 72];

function SunMark() {
  return (
    <svg viewBox="0 0 100 60" width="40" height="24" aria-hidden="true" className="overflow-visible">
      {RAY_ANGLES.map((angle, i) => (
        <g key={angle} transform={`rotate(${angle} 50 54)`}>
          <motion.polygon
            points="46,32 54,32 50,4"
            fill="#3E2C41"
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, duration: 0.8, delay: 0.2 + i * 0.07 }}
          />
        </g>
      ))}
      <path d="M29 54 A21 21 0 0 1 71 54 Z" fill="#F4964A" />
    </svg>
  );
}

export function SiteHeader() {
  const { scrollYProgress } = useScroll();

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-50 border-b border-line/80 bg-cream/82 backdrop-blur-[14px]">
      <div className="band">
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="WakeMates home"
            className="flex items-center gap-2.5 text-plum no-underline hover:text-plum"
          >
            <SunMark />
            <span className="font-display text-[22px] font-extrabold tracking-[-0.03em]">wakemates</span>
          </a>
          <nav className="nav-links" aria-label="Main">
            <a className="btn btn-ghost" href="#how">
              how it works
            </a>
            <a className="btn btn-ghost" href="#features">
              features
            </a>
            <a className="btn btn-ghost" href={site.aboutUrl}>
              about us
            </a>
          </nav>
          <a className="btn btn-primary btn-sm" href="#waitlist">
            Join waitlist
            <ArrowRight size={16} className="arrow" />
          </a>
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-peach via-orange to-coral"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
