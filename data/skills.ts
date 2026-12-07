import { projects } from "./projects";
import type { SkillGroup } from "./types";

/** Core skills, grouped for scanning. Notes are short dummy descriptors. */
export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: [
      { name: "React", code: "Re", note: "Component-driven UIs" },
      { name: "Next.js", code: "Nx", note: "App Router, SSR, SEO" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Node.js", code: "Nd", note: "Runtime and tooling" },
      { name: "Express.js", code: "Ex", note: "REST APIs" },
    ],
  },
  {
    label: "Data",
    skills: [
      { name: "MongoDB", code: "Mg", note: "Document models" },
      { name: "Redis", code: "Rd", note: "Caching and queues" },
    ],
  },
  {
    label: "Cloud & DevOps",
    skills: [
      { name: "AWS", code: "Aw", note: "Hosting and storage" },
      { name: "Docker", code: "Dk", note: "Containers" },
    ],
  },
  {
    label: "Workflow",
    skills: [
      { name: "Git", code: "Gt", note: "Version control" },
      { name: "GitHub", code: "Gh", note: "Reviews and CI" },
    ],
  },
];

const coreSkillNames = new Set(
  skillGroups.flatMap((group) => group.skills.map((skill) => skill.name.toLowerCase())),
);

/** Other tools from the project stacks, derived so the list stays in sync. */
export const additionalTools: string[] = [
  ...new Set(projects.flatMap((project) => project.tech)),
].filter((tool) => !coreSkillNames.has(tool.toLowerCase()));
