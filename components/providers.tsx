"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Honor the OS "reduce motion" setting for every Motion animation. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
