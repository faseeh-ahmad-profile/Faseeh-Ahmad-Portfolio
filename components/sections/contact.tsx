import * as motion from "motion/react-client";
import { contactLinks, siteConfig } from "@/data/site";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowUpRightIcon, MailIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialGlyph } from "@/components/ui/social-links";

export function Contact() {
  const { email } = siteConfig;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate py-20 md:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-linear-to-b from-surface to-canvas"
      />
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="Contact"
              titleId="contact-title"
              title="Let's build something students love."
              description="I'm open to internships, full-time roles and freelance projects in EdTech, web and mobile. Email is the fastest way to reach me."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <div className="rounded-xl bg-surface p-5 shadow-card">
              <p className="text-xs font-bold uppercase tracking-label text-ink-muted">Email</p>
              <a
                href={`mailto:${email}`}
                className="mt-2 block break-all text-lg font-bold text-ink transition-colors duration-200 hover:text-brand md:text-xl"
              >
                {email}
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                <CopyEmailButton email={email} />
                <ButtonLink
                  href={`mailto:${email}`}
                  variant="outline"
                  size="sm"
                  icon={<MailIcon className="size-4" />}
                >
                  Send email
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="mt-3">
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center gap-4 rounded-lg bg-surface p-3 pr-4 shadow-card transition-colors duration-200 hover:bg-surface-raised"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-high text-ink transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                      <SocialGlyph icon={link.icon} className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-ink">{link.label}</span>
                      <span className="block truncate text-xs text-ink-muted">{link.description}</span>
                    </span>
                    <ArrowUpRightIcon className="size-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm email={email} topics={siteConfig.contactTopics} />
        </Reveal>
      </Container>
    </section>
  );
}
