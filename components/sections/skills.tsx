import { additionalTools, skillGroups } from "@/data/skills";
import { Reveal } from "@/components/motion/reveal";
import { Tag } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Skills & tools"
            titleId="skills-title"
            title="The stack I ship with."
            description="Frontend to deployment. These are the tools behind every project on this page."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {skillGroups.map((group, index) => (
            <Reveal key={group.label} delay={(index % 5) * 0.06}>
              <h3 className="text-xs font-bold uppercase tracking-label text-ink-muted">{group.label}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-1">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-3 rounded-md bg-surface p-2 pr-3 shadow-card transition-colors duration-200 hover:bg-surface-raised"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-sm bg-linear-to-br from-surface-higher to-canvas text-sm font-black tracking-tight text-ink shadow-card sm:size-12 sm:text-base"
                    >
                      {skill.code}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-bold text-ink">{skill.name}</span>
                      <span className="block text-xs leading-snug text-ink-muted">{skill.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {additionalTools.length > 0 ? (
          <Reveal className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <h3 className="shrink-0 text-xs font-bold uppercase tracking-label text-ink-muted">
              Also shipped with
            </h3>
            <ul className="flex flex-wrap gap-2">
              {additionalTools.map((tool) => (
                <li key={tool}>
                  <Tag>{tool}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
