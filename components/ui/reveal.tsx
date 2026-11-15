"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE, reveal } from "@/lib/motion";

/** Fades content up into view as it scrolls in; usable from Server Components. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div {...reveal} transition={{ duration: 1, ease: EASE, delay }} className={className}>
      {children}
    </motion.div>
  );
}
