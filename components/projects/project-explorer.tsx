"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Flagship, Project, ProjectFilter } from "@/data/types";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";
import { ProjectLinkButton } from "./project-links";

type ProjectExplorerProps = {
  projects: Project[];
  flagship: Flagship;
  filters: ProjectFilter[];
};

function matches(project: Project, filter: ProjectFilter) {
  return filter === "All" || project.categories.includes(filter);
}

export function ProjectExplorer({ projects, flagship, filters }: ProjectExplorerProps) {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visible = projects.filter((project) => matches(project, filter));
  const flagshipIds = new Set(flagship.projectIds);
  const flagshipProjects = visible.filter((project) => flagshipIds.has(project.id));
  const otherProjects = visible.filter((project) => !flagshipIds.has(project.id));

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {filters.map((option) => {
            const active = option === filter;
            const count = projects.filter((project) => matches(project, option)).length;
            return (
              <motion.button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option)}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "relative inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors duration-200",
                  active ? "text-black" : "bg-surface-raised text-ink hover:bg-surface-high",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="project-filter-active"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                ) : null}
                <span className="relative">{option}</span>
                <span
                  className={cn(
                    "relative text-xs tabular-nums",
                    active ? "text-black/70" : "text-ink-muted",
                  )}
                >
                  {count}
                </span>
              </motion.button>
            );
          })}
        </div>
        <p aria-live="polite" className="text-sm text-ink-muted">
          Showing {visible.length} of {projects.length} projects
        </p>
      </div>

      <div className="relative mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        <AnimatePresence mode="popLayout">
          {flagshipProjects.length > 0 ? (
            <motion.section
              key="flagship"
              layout="position"
              aria-labelledby="flagship-title"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl bg-linear-to-b from-surface-high to-surface p-3 shadow-card md:col-span-2 md:p-4"
            >
              <div className="px-2 pb-5 pt-3 md:px-3">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-label text-ink-muted">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                  {flagship.eyebrow}
                </p>
                <h3
                  id="flagship-title"
                  className="mt-2 font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] md:text-[2rem]"
                >
                  {flagship.name}
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-ink-muted md:text-base">{flagship.tagline}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {flagship.links.map((link, index) => (
                    <ProjectLinkButton
                      key={link.href}
                      link={link}
                      size="fluid"
                      variant={index === 0 ? "primary" : "light"}
                    />
                  ))}
                </div>
              </div>

              <div className="relative grid grid-cols-1 gap-3 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {flagshipProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      nested
                      headingLevel="h4"
                      wide={flagshipProjects.length === 1}
                      delay={index * 0.08}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </motion.section>
          ) : null}

          {otherProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={(index % 2) * 0.08} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
