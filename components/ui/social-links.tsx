import * as motion from "motion/react-client";
import type { SocialIcon, SocialLink } from "@/data/types";
import { cn } from "@/lib/cn";
import { pressMotion } from "./button";
import {
  CalendarIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";

export function SocialGlyph({ icon, className }: { icon: SocialIcon; className?: string }) {
  switch (icon) {
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "mail":
      return <MailIcon className={className} />;
    case "resume":
      return <FileTextIcon className={className} />;
    case "calendar":
      return <CalendarIcon className={className} />;
  }
}

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}

/** Row of circular icon buttons (DESIGN.md: 50% radius icon controls). */
export function SocialLinks({ links, className }: { links: SocialLink[]; className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map((link) => {
        const external = isExternalHref(link.href);
        return (
          <li key={link.label}>
            <motion.a
              href={link.href}
              aria-label={external ? `${link.label} (opens in a new tab)` : link.label}
              title={link.label}
              className="grid size-10 place-items-center rounded-full bg-surface-raised text-ink-muted transition-colors duration-200 hover:bg-surface-high hover:text-ink"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              {...pressMotion}
            >
              <SocialGlyph icon={link.icon} className="size-[18px]" />
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}
