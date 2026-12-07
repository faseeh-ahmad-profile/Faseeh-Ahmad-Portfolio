import type { Ref } from "react";
import { motion, type Variants } from "motion/react";
import type { Project } from "@/data/types";
import { cn } from "@/lib/cn";
import { Badge, Tag } from "@/components/ui/badge";
import { MediaFrame } from "@/components/ui/media-frame";
import { ProjectLinkButton } from "./project-links";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Outer wrapper: scroll reveal, filter enter/exit and layout reflow. */
const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, delay },
  }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2, ease: "easeOut" } },
};

type ProjectCardProps = {
  project: Project;
  /** Forwarded so AnimatePresence "popLayout" can measure the card. */
  ref?: Ref<HTMLDivElement>;
  /** Cards inside the flagship frame sit one elevation level higher. */
  nested?: boolean;
  /** Span both grid columns; the card switches to a side-by-side layout. */
  wide?: boolean;
  headingLevel?: "h3" | "h4";
  /** Stagger delay in seconds when the card scrolls into view. */
  delay?: number;
};

export function ProjectCard({
  project,
  ref,
  nested = false,
  wide = false,
  headingLevel = "h3",
  delay = 0,
}: ProjectCardProps) {
  const Heading = headingLevel;
  const titleId = `${project.id}-title`;

  return (
    <motion.div
      ref={ref}
      layout="position"
      variants={revealVariants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      className={cn(wide && "md:col-span-2")}
    >
      <motion.article
        aria-labelledby={titleId}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        className={cn(
          "group @container relative flex h-full flex-col rounded-xl p-3 shadow-card transition-[background-color,box-shadow] duration-300 hover:shadow-dialog",
          nested ? "bg-surface-raised hover:bg-surface-high" : "bg-surface hover:bg-surface-raised",
        )}
      >
        <div className="flex flex-1 flex-col @2xl:flex-row @2xl:gap-3">
          <div className="overflow-hidden rounded-lg shadow-dialog @2xl:w-[46%] @2xl:shrink-0 @2xl:self-start">
            <MediaFrame
              asset={project.image}
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
              className="transition-transform duration-500 ease-emphasized group-hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-1 flex-col px-2 pb-2 pt-5 @2xl:pl-4 @2xl:pt-2">
            <div className="flex flex-wrap gap-1.5">
              {project.categories.map((category) => (
                <Badge key={category}>{category}</Badge>
              ))}
            </div>

            <Heading
              id={titleId}
              className="mt-3 text-xl font-bold leading-tight tracking-[-0.01em] text-ink"
            >
              {project.name}
              {project.subtitle ? (
                <span className="font-semibold text-ink-muted"> · {project.subtitle}</span>
              ) : null}
            </Heading>
            <p className="mt-2 text-sm text-ink-muted">{project.summary}</p>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-label text-ink">
                  Problem &amp; what I did
                </dt>
                <dd className="mt-1.5 text-ink-muted">{project.problem}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-label text-ink">
                  Result / impact
                </dt>
                <dd className="mt-1.5 font-semibold text-ink-soft">{project.result}</dd>
              </div>
            </dl>

            <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-1.5">
              {project.tech.map((tool) => (
                <li key={tool}>
                  <Tag>{tool}</Tag>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {project.links.map((link) => (
                <ProjectLinkButton key={link.href} link={link} />
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
