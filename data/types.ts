/**
 * Shared content types. Every section of the site is rendered from the data
 * files in this folder, so editing copy never requires touching components.
 */

export type ImageAsset = {
  /** Public URL path. "/images/x.png" maps to the file `public/images/x.png`. */
  src: string;
  /** Recommended export size in pixels. Also sets the rendered aspect ratio. */
  width: number;
  height: number;
  alt: string;
  /** Short name shown on the placeholder until the real file is added. */
  label: string;
  /**
   * Flip to `true` after you drop the file into `/public`.
   * While `false`, a labeled placeholder shows the expected path and size.
   */
  ready: boolean;
};

export type NavItem = {
  label: string;
  /** Matches the `id` of a section on the page. */
  id: string;
};

export type FocusArea = {
  icon: "edtech" | "web" | "mobile";
  title: string;
  text: string;
};

export type SocialIcon = "github" | "linkedin" | "mail" | "resume" | "calendar";

export type SocialLink = {
  label: string;
  /** Short description shown in the contact section. */
  description: string;
  href: string;
  icon: SocialIcon;
  /** Marks dummy URLs that still need replacing. */
  placeholder?: boolean;
};

export type ProjectCategory = "Web" | "Mobile" | "EdTech";
export type ProjectFilter = "All" | ProjectCategory;

export type ProjectLinkKind = "live" | "play-store" | "case-study" | "github";

export type ProjectLink = {
  kind: ProjectLinkKind;
  href: string;
  /** Overrides the default button label for this link kind. */
  label?: string;
  placeholder?: boolean;
};

export type Project = {
  id: string;
  name: string;
  /** Optional qualifier shown next to the name, e.g. "Mobile App". */
  subtitle?: string;
  /** "What it is" */
  summary: string;
  /** "Problem & what I did" */
  problem: string;
  /** "Result / impact" */
  result: string;
  tech: readonly string[];
  categories: readonly ProjectCategory[];
  links: readonly ProjectLink[];
  image: ImageAsset;
};

export type Flagship = {
  eyebrow: string;
  name: string;
  tagline: string;
  /** Projects rendered together inside the flagship showcase. */
  projectIds: readonly string[];
  /** Headline links shown in the showcase header. */
  links: readonly ProjectLink[];
};

export type Skill = {
  name: string;
  /** Two-letter monogram shown on the tile. */
  code: string;
  note: string;
};

export type SkillGroup = {
  label: string;
  skills: readonly Skill[];
};
