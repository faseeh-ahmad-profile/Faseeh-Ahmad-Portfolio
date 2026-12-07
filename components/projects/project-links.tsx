import type { ProjectLink, ProjectLinkKind } from "@/data/types";
import { ButtonLink, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { BookIcon, GitHubIcon, GlobeIcon, SmartphoneIcon } from "@/components/ui/icons";

const linkMeta: Record<ProjectLinkKind, { label: string; Icon: typeof GlobeIcon }> = {
  live: { label: "Live site", Icon: GlobeIcon },
  "play-store": { label: "Google Play", Icon: SmartphoneIcon },
  "case-study": { label: "Case study", Icon: BookIcon },
  github: { label: "GitHub", Icon: GitHubIcon },
};

export function ProjectLinkButton({
  link,
  variant = "outline",
  size = "sm",
}: {
  link: ProjectLink;
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  const { label, Icon } = linkMeta[link.kind];
  return (
    <ButtonLink
      href={link.href}
      external
      variant={variant}
      size={size}
      icon={<Icon className="size-4" />}
    >
      {link.label ?? label}
    </ButtonLink>
  );
}
