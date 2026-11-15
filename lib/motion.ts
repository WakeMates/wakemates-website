import type { MotionProps } from "motion/react";

/** The brand's "expo out" curve, same as the CSS `--ease` token. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Fade + rise + unblur once an element scrolls into view. */
export const reveal: MotionProps = {
  initial: { opacity: 0, y: 48, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 1, ease: EASE },
};
