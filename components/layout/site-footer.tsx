import { cacheLife } from "next/cache";
import { siteConfig, socialLinks } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ArrowUpIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/social-links";

/**
 * Cache Components rejects `new Date()` during prerendering unless it is
 * cached. The year barely changes, so a long-lived cache entry is enough.
 */
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="relative">
      <div aria-hidden="true" className="h-px bg-white/[0.06]" />
      <Container className="py-12 md:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-brand text-[13px] font-black tracking-tight text-black">
                {siteConfig.initials}
              </span>
              <span className="text-[15px] font-bold tracking-tight text-ink">{siteConfig.name}</span>
            </a>
            <p className="mt-4 text-sm text-ink-muted">
              EdTech developer and software engineer building AI-powered learning products for
              the web and mobile. {siteConfig.location}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-bold uppercase tracking-label text-ink-muted">Quick links</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm font-bold text-ink-soft transition-colors duration-200 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-label text-ink-muted">Elsewhere</h2>
            <SocialLinks links={socialLinks} className="mt-4" />
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-4 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-bold uppercase tracking-button text-ink-soft transition-colors duration-200 hover:text-ink"
          >
            Back to top
            <ArrowUpIcon className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
