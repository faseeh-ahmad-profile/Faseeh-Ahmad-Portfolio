import type { ReactNode } from "react";
import * as motion from "motion/react-client";
import { cn } from "@/lib/cn";
import { ArrowUpRightIcon } from "./icons";

export type ButtonVariant = "primary" | "outline" | "dark" | "light";
export type ButtonSize = "sm" | "md" | "lg" | "fluid";

/*
 * Pill buttons from DESIGN.md: full radius, bold uppercase labels with 1.4px
 * tracking. Green (primary) is reserved for the main call to action in a view.
 */
const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand text-black hover:bg-brand-deep",
  outline: "text-ink inset-ring inset-ring-line-strong hover:bg-white hover:text-black hover:inset-ring-white",
  dark: "bg-surface-raised text-ink hover:bg-surface-high",
  light: "bg-light text-surface hover:bg-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 gap-1.5 px-4 text-xs",
  md: "h-11 gap-2 px-6 text-sm",
  lg: "h-12 gap-2 px-8 text-sm",
  /** Small on phones, medium from the `sm` breakpoint up. For long labels. */
  fluid: "h-9 gap-1.5 px-4 text-xs sm:h-11 sm:gap-2 sm:px-6 sm:text-sm",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-full font-bold uppercase leading-none tracking-button transition-[background-color,color,box-shadow] duration-200",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

/** Shared press feedback: a slight grow on hover and a squeeze on tap. */
export const pressMotion = {
  whileHover: { scale: 1.04 },
  whileTap: { scale: 0.96 },
  transition: { type: "spring", stiffness: 520, damping: 30, mass: 0.6 },
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Opens in a new tab and shows the outbound arrow. */
  external?: boolean;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Optional trailing icon (external links get an outbound arrow automatically). */
  iconEnd?: ReactNode;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant,
  size,
  external = false,
  icon,
  iconEnd,
  className,
}: ButtonLinkProps) {
  return (
    <motion.a
      href={href}
      className={buttonClasses({ variant, size, className })}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...pressMotion}
    >
      {icon}
      <span>{children}</span>
      {iconEnd}
      {external ? (
        <>
          <ArrowUpRightIcon className="size-4 shrink-0" />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      ) : null}
    </motion.a>
  );
}
