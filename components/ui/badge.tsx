import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** DESIGN.md badge: 10.5px semibold on a 2px radius. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xs bg-white/10 px-1.5 py-0.5 text-badge font-semibold capitalize text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small pill used for tech stacks and tool lists. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white/[0.07] px-2.5 py-1 text-xs font-bold text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
