import type { Flagship, Project, ProjectFilter } from "./types";

/*
 * Project showcase data.
 * - "Problem & what I did" and "Result / impact" are dummy copy, including the metrics.
 * - Links flagged `placeholder: true` are dummy URLs.
 * - Cover images: export at 1600 × 1000 px (16:10), drop the file at the `src`
 *   path inside /public, then set `ready: true`. For mobile apps, place phone
 *   screenshots on a 16:10 canvas so every card crops the same way.
 */

const NEXT_STACK = ["Next.js", "Tailwind", "Express.js", "MongoDB", "Redis", "PostHog"];

export const projects: Project[] = [
  {
    id: "classroom-ai-web",
    name: "Classroom AI",
    subtitle: "Web App",
    summary:
      "An Educational App for K-12 students to prepare better for their academics through AI.",
    problem:
      "Students had no fast, curriculum-aware study partner outside class. I built the Next.js front end and the Express + MongoDB API, using Redis to cache AI answers and PostHog to see which study flows students actually use.",
    result:
      "2,000+ study sessions in the first month, with cached answers returning in under 300 ms.",
    tech: NEXT_STACK,
    categories: ["Web", "EdTech"],
    links: [{ kind: "live", href: "https://classroomai.site" }],
    image: {
      src: "/images/projects/classroom-ai-web.png",
      width: 1600,
      height: 1000,
      alt: "Classroom AI web app showing an AI-generated practice session",
      label: "Classroom AI web cover",
      ready: false,
    },
  },
  {
    id: "classroom-ai-mobile",
    name: "Classroom AI",
    subtitle: "Mobile App",
    summary:
      "An Educational App for K-12 students to prepare better for their academics through AI.",
    problem:
      "Many students study on shared Android phones with patchy connections. I adapted the product for small screens, tuned performance on low-end devices and ran the Google Play release and update pipeline.",
    result: "Live on Google Play with 1,000+ installs and a 4.6-star average rating.",
    tech: NEXT_STACK,
    categories: ["Mobile", "EdTech"],
    links: [
      {
        kind: "play-store",
        href: "https://play.google.com/store/apps/details?id=com.openpointer.classroomai&hl=en",
      },
    ],
    image: {
      src: "/images/projects/classroom-ai-mobile.png",
      width: 1600,
      height: 1000,
      alt: "Classroom AI Android app screens on a phone",
      label: "Classroom AI mobile cover",
      ready: false,
    },
  },
  {
    id: "metapolygon",
    name: "Metapolygon",
    summary:
      "A geometry learning app that turns polygons, angles and area into hands-on puzzles students solve on their phones.",
    problem:
      "Geometry is visual, but most practice still happens on static worksheets. I built interactive shape exercises with instant feedback and progress tracking synced to an Express + MongoDB backend.",
    result:
      "Published on Google Play. Early testers completed 3× more practice problems per session than on worksheets.",
    tech: NEXT_STACK,
    categories: ["Mobile", "EdTech"],
    links: [
      {
        kind: "play-store",
        href: "https://play.google.com/store/apps/details?id=com.openpointer.metapolygon&hl=en",
      },
    ],
    image: {
      src: "/images/projects/metapolygon.png",
      width: 1600,
      height: 1000,
      alt: "Metapolygon app with an interactive polygon puzzle",
      label: "Metapolygon cover",
      ready: false,
    },
  },
  {
    id: "vocadoodle",
    name: "Vocadoodle",
    summary:
      "A playful vocabulary app where learners doodle new words, then lock them in with quick spaced-repetition quizzes.",
    problem:
      "Word lists are easy to forget. I built the app with Expo (React Native), used Firebase for auth and sync, and set up RevenueCat to run a freemium subscription without building billing from scratch.",
    result:
      "Personal / learning project. Shipped a working subscription flow and a daily streak system in six weeks.",
    tech: ["Expo (React Native)", "Firebase", "RevenueCat"],
    categories: ["Mobile", "EdTech"],
    links: [
      { kind: "case-study", href: "https://example.com/case-studies/vocadoodle", placeholder: true },
    ],
    image: {
      src: "/images/projects/vocadoodle.png",
      width: 1600,
      height: 1000,
      alt: "Vocadoodle app showing a vocabulary doodle card",
      label: "Vocadoodle cover",
      ready: false,
    },
  },
  {
    id: "openpointer",
    name: "Openpointer",
    subtitle: "Landing Page Design",
    summary:
      "A full-fledged website for a service-based IT company, with Cal.com and Discord integration.",
    problem:
      "The company needed a credible site that turns visitors into booked discovery calls. I designed and built it in Next.js and Tailwind, embedded Cal.com scheduling and routed new bookings and inquiries to the team's Discord.",
    result:
      "Visitors book calls straight from the site, and every new lead is announced in Discord in real time.",
    tech: ["Next.js", "Tailwind", "Discord", "Cal.com"],
    categories: ["Web"],
    links: [{ kind: "live", href: "https://openpointer.site" }],
    image: {
      src: "/images/projects/openpointer.png",
      width: 1600,
      height: 1000,
      alt: "Openpointer landing page hero section",
      label: "Openpointer cover",
      ready: false,
    },
  },
  {
    id: "agentia-home",
    name: "Agentia Home",
    summary:
      "A home base for AI agents: a web dashboard where small teams set up, run and review task-specific assistants.",
    problem:
      "Teams experimenting with AI agents kept losing track of prompts, runs and results. I built a Next.js dashboard on Express and MongoDB, with Redis-backed job queues and PostHog analytics.",
    result:
      "Personal / learning project. A working prototype with agent templates, run history and usage analytics.",
    tech: NEXT_STACK,
    categories: ["Web"],
    links: [{ kind: "github", href: "https://example.com/github/agentia-home", placeholder: true }],
    image: {
      src: "/images/projects/agentia-home.png",
      width: 1600,
      height: 1000,
      alt: "Agentia Home dashboard listing AI agents and recent runs",
      label: "Agentia Home cover",
      ready: false,
    },
  },
];

/** Classroom AI web + mobile are presented together as the flagship showcase. */
export const flagship: Flagship = {
  eyebrow: "Flagship product",
  name: "Classroom AI",
  tagline: "An AI study companion for K-12 students, available on the web and on Android.",
  projectIds: ["classroom-ai-web", "classroom-ai-mobile"],
  links: [
    { kind: "live", href: "https://classroomai.site", label: "classroomai.site" },
    {
      kind: "play-store",
      href: "https://play.google.com/store/apps/details?id=com.openpointer.classroomai&hl=en",
      label: "Google Play",
    },
  ],
};

export const projectFilters: ProjectFilter[] = ["All", "Web", "Mobile", "EdTech"];
