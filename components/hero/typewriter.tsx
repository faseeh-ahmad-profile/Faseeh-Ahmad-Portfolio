"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const TYPE_MS = 75;
const DELETE_MS = 40;
const HOLD_MS = 1900;
const NEXT_ROLE_MS = 380;
const REDUCED_MOTION_SWAP_MS = 3200;

type Line = {
  /** "a" or "an" when the prefix ends with the article "a", otherwise null. */
  article: "a" | "an" | null;
  /** Characters typed in the prefix color before the role: "n " or " ". */
  head: string;
  role: string;
  full: string;
};

type Phase = "typing" | "deleting";
type TypewriterState = { index: number; count: number; phase: Phase };

/**
 * When the prefix ends in "a" (as in "I am a"), roles that start with a vowel
 * get an "n" typed first, so the line reads "I am an Edtech Developer".
 */
function buildLines(prefix: string, roles: readonly string[]): Line[] {
  const endsWithArticle = /\ba$/i.test(prefix.trim());
  return roles.map((role) => {
    const article = endsWithArticle ? (/^[aeiou]/i.test(role) ? "an" : "a") : null;
    const head = article === "an" ? "n " : " ";
    return { article, head, role, full: head + role };
  });
}

function buildScreenReaderText(prefix: string, lines: Line[]): string {
  const trimmed = prefix.trim();
  const stem = lines[0]?.article ? trimmed.replace(/\s*a$/i, "") : trimmed;
  const items = lines.map((line) => (line.article ? `${line.article} ${line.role}` : line.role));
  return `${stem} ${new Intl.ListFormat("en", { type: "conjunction" }).format(items)}.`;
}

type TypewriterProps = {
  /** Fixed text before the rotating role, e.g. "I am a". */
  prefix: string;
  roles: readonly string[];
  className?: string;
};

export function Typewriter({ prefix, roles, className }: TypewriterProps) {
  const lines = useMemo(() => buildLines(prefix, roles), [prefix, roles]);
  const srText = useMemo(() => buildScreenReaderText(prefix, lines), [prefix, lines]);

  // Start on the fully typed first role so the server HTML reads as a complete sentence.
  const [state, setState] = useState<TypewriterState>(() => ({
    index: 0,
    count: lines[0]?.full.length ?? 0,
    phase: "typing",
  }));

  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Pause while off screen; nothing to cycle with fewer than two roles.
    if (!inView || lines.length < 2) return;

    // Reduced motion: swap whole roles on a slow timer, no per-letter animation.
    if (reduceMotion) {
      const id = window.setTimeout(() => {
        setState((current) => {
          const index = (current.index + 1) % lines.length;
          return { index, count: lines[index].full.length, phase: "typing" };
        });
      }, REDUCED_MOTION_SWAP_MS);
      return () => window.clearTimeout(id);
    }

    const { index, count, phase } = state;
    const full = lines[index].full;
    let delay: number;
    let next: TypewriterState;

    if (phase === "typing") {
      if (count < full.length) {
        delay = TYPE_MS;
        next = { index, count: count + 1, phase };
      } else {
        delay = HOLD_MS;
        next = { index, count, phase: "deleting" };
      }
    } else if (count > 0) {
      delay = DELETE_MS;
      next = { index, count: count - 1, phase };
    } else {
      delay = NEXT_ROLE_MS;
      next = { index: (index + 1) % lines.length, count: 0, phase: "typing" };
    }

    const id = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(id);
  }, [state, inView, reduceMotion, lines]);

  const line = lines[state.index];
  if (!line) return null;

  const typed = line.full.slice(0, state.count);
  const headTyped = typed.slice(0, line.head.length);
  const roleTyped = typed.slice(line.head.length);
  const isChanging =
    !reduceMotion &&
    (state.phase === "typing" ? state.count < line.full.length : state.count > 0);

  return (
    <p ref={ref} className={cn("relative grid", className)}>
      <span className="sr-only">{srText}</span>

      {/* Invisible copies of every full line share one grid cell, so the
          block always reserves the size of the longest line. */}
      {lines.map((item) => (
        <span key={item.role} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {prefix}
          {item.head}
          {item.role}
          <Caret />
        </span>
      ))}

      <span aria-hidden="true" className="col-start-1 row-start-1">
        {prefix}
        {headTyped}
        <span className="text-brand">{roleTyped}</span>
        <Caret blinking={!isChanging} />
      </span>
    </p>
  );
}

function Caret({ blinking = true }: { blinking?: boolean }) {
  return (
    <span
      className={cn(
        "ml-[0.06em] inline-block h-[0.92em] w-[0.08em] min-w-[2px] rounded-[1px] bg-brand align-[-0.12em]",
        blinking && "animate-caret motion-reduce:animate-none",
      )}
    />
  );
}
