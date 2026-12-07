import type { FocusArea, ImageAsset, NavItem, SocialLink } from "./types";

/*
 * Personal info that powers the header, hero, about, contact and footer.
 * Anything marked "Dummy" is placeholder copy: replace it with your own words.
 */

const email = "faseeh.ahmad.mail@gmail.com";

const links = {
  github: "https://github.com/faseeh-ahmad-profile",
  linkedin: "https://www.linkedin.com/in/faseehahmd/",
  // Placeholder links: replace with your real URLs.
  resume: "https://example.com/faseeh-ahmad-resume.pdf",
  bookCall: "https://example.com/book-a-call",
};

const nav: NavItem[] = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

// Dummy copy.
const focusAreas: FocusArea[] = [
  {
    icon: "edtech",
    title: "EdTech products",
    text: "AI study tools and learning apps designed around how K-12 students actually revise and practice.",
  },
  {
    icon: "web",
    title: "Full-stack web",
    text: "Next.js front ends on Express, MongoDB and Redis back ends, measured with product analytics.",
  },
  {
    icon: "mobile",
    title: "Mobile apps",
    text: "Android apps shipped to Google Play with Expo and React Native or a shared web codebase.",
  },
];

/**
 * Profile photo at `public/profile-image.jpg`, cropped to a circle.
 * It is 400 × 400 px. An 800 × 800 px (1:1) export will look sharper on
 * high-density screens; keep the same path and update width/height to match.
 */
const heroImage: ImageAsset = {
  src: "/profile-image.jpg",
  width: 400,
  height: 400,
  alt: "Portrait of Faseeh Ahmad",
  label: "Profile photo",
  ready: true,
};

export const siteConfig = {
  name: "Faseeh Ahmad",
  initials: "FA",
  title: "Faseeh Ahmad | EdTech Developer & Software Engineer",
  description:
    "Faseeh Ahmad is an EdTech developer, software engineer and mobile app developer based in Islamabad, Pakistan, building AI-powered learning products with Next.js, Node.js and MongoDB.",
  location: "Islamabad, PK / Remote",
  email,
  links,
  nav,

  /** Hero typewriter: the prefix stays fixed while the roles cycle after it. */
  typewriter: {
    prefix: "I am a",
    roles: ["Edtech Developer", "Software Engineer", "Student", "Mobile App Developer"],
  },

  availability: "Open to internships, full-time roles & freelance work",

  /** Hero value proposition. */
  pitch:
    "I design and ship AI-powered learning products, from fast Next.js web apps to Android apps on Google Play, along with the Node.js backends that keep them running.",

  // Dummy bio (3 sentences).
  bio: [
    "I'm a software engineer and student from Islamabad who builds EdTech products end to end, from the first wireframe to the Play Store release.",
    "I do my best work turning a fuzzy learning problem into a fast, accessible product: a Next.js web app, a React Native mobile app, and the APIs and data behind them.",
    "I'm looking for internships, full-time roles and freelance projects with teams building in education, AI or developer tools.",
  ],

  focusAreas,

  // "At a glance" facts in the About section. Dummy values: edit freely.
  facts: [
    { label: "Based in", value: "Islamabad, Pakistan" },
    { label: "Works", value: "Remote or on-site in Islamabad" },
    { label: "Focus", value: "EdTech, full-stack web, mobile" },
    { label: "Currently", value: "Software engineering student" },
  ],

  heroImage,

  /** Floating info cards around the hero photo. */
  heroHighlights: [
    { eyebrow: "Flagship", title: "Classroom AI · Web + Android", monogram: "CA" },
    { eyebrow: "Core stack", title: "Next.js · Node.js · MongoDB", monogram: "</>" },
  ],

  contactTopics: [
    "Full-time role",
    "Internship",
    "Freelance project",
    "Collaboration",
    "Something else",
  ],
};

/** Icon-only social links used in the hero and footer. */
export const socialLinks: SocialLink[] = [
  { label: "GitHub", description: "faseeh-ahmad-profile", href: links.github, icon: "github" },
  { label: "LinkedIn", description: "in/faseehahmd", href: links.linkedin, icon: "linkedin" },
  { label: "Email", description: email, href: `mailto:${email}`, icon: "mail" },
];

/** Profiles and extra links listed in the contact section. */
export const contactLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    description: "Experience, education and recommendations",
    href: links.linkedin,
    icon: "linkedin",
  },
  {
    label: "GitHub",
    description: "Code, experiments and side projects",
    href: links.github,
    icon: "github",
  },
  {
    label: "Resume",
    description: "One-page PDF",
    href: links.resume,
    icon: "resume",
    placeholder: true,
  },
  {
    label: "Book a call",
    description: "30-minute intro call",
    href: links.bookCall,
    icon: "calendar",
    placeholder: true,
  },
];
