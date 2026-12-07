import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Two-digit section number, e.g. "01". */
  index: string;
  eyebrow: string;
  title: ReactNode;
  /** Used for the section's aria-labelledby. */
  titleId: string;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  titleId,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-label text-ink-muted">
        <span className="text-ink">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line" />
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-4 text-balance font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-[2.5rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty text-base text-ink-muted md:text-[17px]">{description}</p>
      ) : null}
    </div>
  );
}
