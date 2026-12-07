import { siteConfig, socialLinks } from "@/data/site";
import { HeroVisual } from "@/components/hero/hero-visual";
import { Typewriter } from "@/components/hero/typewriter";
import { Rise } from "@/components/motion/rise";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/social-links";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Achromatic header gradient, the way a cover image tints a page header. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[46rem] bg-linear-to-b from-surface-higher via-canvas/90 to-canvas"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.07),transparent)]"
      />

      <Container className="grid grid-cols-1 items-center gap-14 pb-20 pt-32 md:pt-40 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-7">
          <Rise>
            <p className="inline-flex items-center gap-2.5 text-balance rounded-[20px] bg-surface-raised/80 py-1.5 pl-3 pr-4 text-xs font-bold text-ink-soft shadow-card backdrop-blur">
              <span aria-hidden="true" className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
              </span>
              {siteConfig.availability}
            </p>
          </Rise>

          <Rise delayMs={80}>
            <h1
              id="hero-title"
              className="mt-7 font-display text-[clamp(3.25rem,10vw,6.75rem)] font-black leading-[0.92] tracking-[-0.045em]"
            >
              {siteConfig.name}
            </h1>
          </Rise>

          <Rise delayMs={160}>
            <Typewriter
              prefix={siteConfig.typewriter.prefix}
              roles={siteConfig.typewriter.roles}
              className="mt-5 font-display text-[1.625rem] font-bold leading-tight tracking-[-0.02em] sm:text-3xl md:text-[2.25rem]"
            />
          </Rise>

          <Rise delayMs={240}>
            <p className="mt-6 max-w-xl text-pretty text-base text-ink-muted md:text-lg">
              {siteConfig.pitch}
            </p>
          </Rise>

          <Rise delayMs={320} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink
              href="#projects"
              size="lg"
              className="w-full sm:w-auto"
              iconEnd={<ArrowRightIcon className="size-4" />}
            >
              View projects
            </ButtonLink>
            <ButtonLink href="#contact" size="lg" variant="outline" className="w-full sm:w-auto">
              Contact me
            </ButtonLink>
          </Rise>

          <Rise delayMs={400} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-ink-soft">
              <MapPinIcon className="size-4 text-ink-muted" />
              {siteConfig.location}
            </p>
            <span aria-hidden="true" className="hidden h-5 w-px bg-line xs:block" />
            <SocialLinks links={socialLinks} />
          </Rise>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
