"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Honors the OS "reduce motion" setting site-wide: transform and layout
 * animations are skipped, opacity fades are kept.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
