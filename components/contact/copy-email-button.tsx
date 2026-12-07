"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { buttonClasses, pressMotion } from "@/components/ui/button";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";

type CopyStatus = "idle" | "copied" | "failed";

const RESET_AFTER_MS = 2200;

const statusLabel: Record<CopyStatus, string> = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Copy failed",
};

const announcement: Record<CopyStatus, string> = {
  idle: "",
  copied: "Email address copied to the clipboard.",
  failed: "Couldn't copy automatically. Select the email address and copy it manually.",
};

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  // Return to the idle label shortly after showing feedback.
  useEffect(() => {
    if (status === "idle") return;
    const id = window.setTimeout(() => setStatus("idle"), RESET_AFTER_MS);
    return () => window.clearTimeout(id);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Clipboard API is unavailable (non-secure context) or permission was denied.
      setStatus("failed");
    }
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={handleCopy}
        className={buttonClasses({ variant: "dark", size: "sm", className: "min-w-[9.5rem]" })}
        {...pressMotion}
      >
        <span className="relative grid size-4 place-items-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={status === "copied" ? "check" : "copy"}
              className="absolute inset-0 grid place-items-center"
              initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
              transition={{ type: "spring", stiffness: 600, damping: 30 }}
            >
              {status === "copied" ? (
                <CheckIcon className="size-4 text-brand" />
              ) : (
                <CopyIcon className="size-4" />
              )}
            </motion.span>
          </AnimatePresence>
        </span>
        <span>{statusLabel[status]}</span>
      </motion.button>
      <span role="status" aria-live="polite" className="sr-only">
        {announcement[status]}
      </span>
    </>
  );
}
