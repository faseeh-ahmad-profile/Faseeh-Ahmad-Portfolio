import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * CSS-only entrance for above-the-fold content. It starts on first paint, so
 * the hero never waits for hydration, and it is skipped under reduced motion.
 */
export function Rise({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  return (
    <div
      className={cn("animate-rise motion-reduce:animate-none", className)}
      style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
