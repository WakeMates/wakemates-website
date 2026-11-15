"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll } from "motion/react";
import { ArrowRight } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/logo";
import { site } from "@/lib/site";

export function SiteHeader() {
  const { scrollYProgress } = useScroll();
  const pathname = usePathname();

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-50 border-b border-line/80 bg-cream/82 backdrop-blur-[14px]">
      <div className="band">
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="WakeMates home"
            className="flex items-center gap-2.5 text-plum no-underline hover:text-plum"
          >
            <motion.span
              className="inline-flex drop-shadow-[0_4px_10px_rgba(255,138,0,0.35)]"
              initial={{ scale: 0.4, rotate: -12, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.8, delay: 0.1 }}
            >
              <LogoMark size={34} gradientId="wm-logo-nav" />
            </motion.span>
            <span className="font-display text-[22px] font-extrabold tracking-[-0.03em]">wakemates</span>
          </Link>
          <nav className="nav-links" aria-label="Main">
            <Link className="btn btn-ghost" href="/#how">
              how it works
            </Link>
            <Link className="btn btn-ghost" href="/#features">
              features
            </Link>
            <Link
              className="btn btn-ghost aria-[current=page]:bg-plum/6"
              href={site.aboutUrl}
              aria-current={pathname === site.aboutUrl ? "page" : undefined}
            >
              about us
            </Link>
          </nav>
          <Link className="btn btn-primary btn-sm" href="/#waitlist">
            Join waitlist
            <ArrowRight size={16} className="arrow" />
          </Link>
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-sun via-amber to-orange"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
