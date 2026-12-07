import type { ReactNode } from "react";
import * as motion from "motion/react-client";
import { siteConfig } from "@/data/site";
import { Rise } from "@/components/motion/rise";
import { MediaFrame } from "@/components/ui/media-frame";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Circular profile photo with two floating highlight cards. */
export function HeroVisual() {
  const [first, second] = siteConfig.heroHighlights;

  return (
    <div className="relative mx-auto w-full max-w-[18.5rem] sm:max-w-[22rem] lg:mr-0 lg:max-w-[25rem]">
      <Rise delayMs={200}>
        <div className="rounded-full bg-linear-to-b from-white/12 to-white/0 p-2 shadow-dialog">
          <MediaFrame
            asset={siteConfig.heroImage}
            shape="circle"
            eager
            sizes="(min-width: 1024px) 400px, (min-width: 576px) 352px, 296px"
          />
        </div>
      </Rise>

      {first ? (
        <FloatingCard className="-left-2 bottom-6 sm:-left-10 sm:bottom-10" delay={0.7} floatDelay={0}>
          <Highlight {...first} />
        </FloatingCard>
      ) : null}
      {second ? (
        <FloatingCard className="-right-1 top-4 sm:-right-8 sm:top-8" delay={0.85} floatDelay={1.4}>
          <Highlight {...second} />
        </FloatingCard>
      ) : null}
    </div>
  );
}

function FloatingCard({
  children,
  className,
  delay,
  floatDelay,
}: {
  children: ReactNode;
  className?: string;
  delay: number;
  floatDelay: number;
}) {
  return (
    <motion.div
      data-reveal=""
      className={cn("absolute", className)}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      <motion.div
        className="flex items-center gap-3 rounded-lg bg-surface-raised/90 py-2.5 pl-2.5 pr-4 shadow-dialog backdrop-blur-md"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: floatDelay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Highlight({ eyebrow, title, monogram }: { eyebrow: string; title: string; monogram: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-md bg-linear-to-br from-surface-higher to-canvas font-mono text-xs font-bold text-ink shadow-card"
      >
        {monogram}
      </span>
      <span className="min-w-0">
        <span className="block text-badge font-semibold uppercase tracking-label text-ink-muted">
          {eyebrow}
        </span>
        <span className="block whitespace-nowrap text-[13px] font-bold text-ink sm:text-sm">{title}</span>
      </span>
    </>
  );
}
