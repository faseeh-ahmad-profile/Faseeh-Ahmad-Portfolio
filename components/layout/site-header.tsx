"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

const SECTION_IDS = siteConfig.nav.map((item) => item.id);

/* Header turns solid once the page scrolls. Read through an external store,
   so the server and first client render agree (not scrolled). */
function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getIsScrolled = () => window.scrollY > 12;
const getServerIsScrolled = () => false;

/** Scroll-spy: the section crossing the middle of the viewport is active. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const intersecting = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }
        setActive(ids.find((id) => intersecting.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export function SiteHeader() {
  const scrolled = useSyncExternalStore(subscribeToScroll, getIsScrolled, getServerIsScrolled);
  const active = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open: Escape closes it, and so does widening the viewport.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onViewportChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, [menuOpen]);

  // Any link inside the mobile menu closes it.
  function closeOnLinkClick(event: MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
  }

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        solid ? "bg-canvas/85 shadow-dialog backdrop-blur-md" : "bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${siteConfig.name}, back to top`}
          className="group flex items-center gap-2.5 rounded-full"
        >
          <span className="grid size-9 place-items-center rounded-full bg-brand text-[13px] font-black tracking-tight text-black transition-transform duration-300 group-hover:scale-105">
            {siteConfig.initials}
          </span>
          <span className="text-[15px] font-bold tracking-tight text-ink">{siteConfig.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm transition-colors duration-200",
                      isActive ? "font-bold text-ink" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-surface-raised"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    ) : null}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="max-sm:hidden">
            <ButtonLink href="#contact" size="sm">
              Get in touch
            </ButtonLink>
          </div>
          <motion.button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            whileTap={{ scale: 0.9 }}
            className="grid size-10 place-items-center rounded-full bg-surface-raised text-ink transition-colors duration-200 hover:bg-surface-high md:hidden"
          >
            {menuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </motion.button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden"
          >
            <Container className="pb-4">
              <nav aria-label="Mobile" onClick={closeOnLinkClick}>
                <ul className="grid gap-1 rounded-xl bg-surface-raised p-2 shadow-dialog">
                  {siteConfig.nav.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={active === item.id ? "true" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-4 py-3 text-base font-bold transition-colors duration-200 hover:bg-surface-high",
                          active === item.id ? "text-brand" : "text-ink",
                        )}
                      >
                        {item.label}
                        <ArrowRightIcon className="size-4 text-ink-muted" />
                      </a>
                    </li>
                  ))}
                  <li className="px-2 pb-2 pt-3">
                    <ButtonLink href="#contact" size="md" className="w-full">
                      Get in touch
                    </ButtonLink>
                  </li>
                </ul>
              </nav>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
