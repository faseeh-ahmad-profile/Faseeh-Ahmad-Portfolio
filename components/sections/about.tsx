import * as motion from "motion/react-client";
import { siteConfig } from "@/data/site";
import type { FocusArea } from "@/data/types";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CodeIcon, FileTextIcon, GraduationCapIcon, SmartphoneIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";

const focusIcons: Record<FocusArea["icon"], typeof CodeIcon> = {
  edtech: GraduationCapIcon,
  web: CodeIcon,
  mobile: SmartphoneIcon,
};

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="About"
              titleId="about-title"
              title="I build learning products students actually use."
            />
            <div className="mt-6 max-w-2xl space-y-4 text-pretty text-base text-ink-muted md:text-[17px]">
              {siteConfig.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <aside
              aria-label="At a glance"
              className="rounded-xl bg-surface p-6 shadow-card md:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xs font-bold uppercase tracking-label text-ink-muted">At a glance</h3>
                <p className="inline-flex items-center gap-2 text-xs font-bold text-ink">
                  <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                  Available
                </p>
              </div>
              <dl className="mt-5 divide-y divide-white/[0.06]">
                {siteConfig.facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="text-sm text-ink-muted">{fact.label}</dt>
                    <dd className="text-right text-sm font-bold text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <ButtonLink
                href={siteConfig.links.resume}
                external
                variant="outline"
                size="sm"
                className="mt-6"
                icon={<FileTextIcon className="size-4" />}
              >
                Resume
              </ButtonLink>
            </aside>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {siteConfig.focusAreas.map((area, index) => {
            const Icon = focusIcons[area.icon];
            return (
              <li key={area.title}>
                <Reveal delay={index * 0.08} className="h-full">
                  <motion.div
                    className="group h-full rounded-xl bg-surface p-6 shadow-card transition-colors duration-300 hover:bg-surface-raised"
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  >
                    <span className="grid size-11 place-items-center rounded-full bg-surface-high text-ink transition-colors duration-300 group-hover:bg-white group-hover:text-black">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold leading-[1.3] text-ink">{area.title}</h3>
                    <p className="mt-2 text-sm text-ink-muted">{area.text}</p>
                  </motion.div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
