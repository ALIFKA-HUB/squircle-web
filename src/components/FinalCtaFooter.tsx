import { ArrowUpRight } from '@phosphor-icons/react';
import {
  GITHUB_README_URL,
  GITHUB_REPO_URL,
  GITHUB_SKILL_URL,
  NAV_LINKS,
} from '../lib/site';
import { CopyCommandBar } from './CopyCommandBar';
import { IconPicture } from './IconPicture';
import { SectionReveal } from './SectionReveal';

export function FinalCtaFooter() {
  return (
    <div className="section-cta-rig studio-seam relative overflow-hidden border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="studio-dot-matrix pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-65"
      />
      <section
        aria-labelledby="cta-heading"
        className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      >
        <SectionReveal>
          {/* Floating tactile bare squircle trio with gentle desynchronized idle float */}
          <div className="mx-auto mb-8 flex items-center justify-center">
            <div className="flex items-center justify-center">
              <div
                className="hero-idle-float -mr-4 h-[76px] w-[76px] sm:h-[104px] sm:w-[104px]"
                style={{ animationDuration: '5.8s', animationDelay: '-1.1s' }}
              >
                <div className="h-full w-full -rotate-8">
                  <IconPicture
                    slug="04-bloop"
                    alt="Bloop bare squircle"
                    variant="bare"
                    size={104}
                    sizesAttr="(max-width: 639px) 76px, 104px"
                    className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                  />
                </div>
              </div>
              <div
                className="hero-idle-float-alt z-10 h-[88px] w-[88px] sm:h-[120px] sm:w-[120px]"
                style={{ animationDuration: '6.5s', animationDelay: '-2.8s' }}
              >
                <IconPicture
                  slug="12-prism"
                  alt="Prism bare squircle"
                  variant="bare"
                  size={120}
                  sizesAttr="(max-width: 639px) 88px, 120px"
                  className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
                />
              </div>
              <div
                className="hero-idle-float -ml-4 h-[76px] w-[76px] sm:h-[104px] sm:w-[104px]"
                style={{ animationDuration: '6.1s', animationDelay: '-4.2s' }}
              >
                <div className="h-full w-full rotate-8">
                  <IconPicture
                    slug="18-warp"
                    alt="Warp bare squircle"
                    variant="bare"
                    size={104}
                    sizesAttr="(max-width: 639px) 76px, 104px"
                    className="h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                  />
                </div>
              </div>
            </div>
          </div>

          <h2
            id="cta-heading"
            className="mx-auto text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.032em]"
          >
            <span className="block text-[#8E8E93]">Install once.</span>
            <span className="block text-[#F4F3EE]">Ship cohesive icons.</span>
          </h2>

          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3">
            <CopyCommandBar className="text-left" />
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F4F3EE] px-5 text-[14px] font-medium text-[#0B0B0D] transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </SectionReveal>
      </section>

      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 text-[13px] text-[#82828A] md:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-5 shrink-0" aria-hidden="true">
              <IconPicture
                slug="01-nori"
                alt=""
                variant="bare"
                size={20}
                sizesAttr="20px"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-medium text-[#F4F3EE]">squircle</span>
            <span className="h-3 w-px bg-white/[0.12]" aria-hidden="true" />
            <span>MIT License</span>
          </div>

          <nav aria-label="Footer sections" className="flex flex-wrap items-center justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
            >
              ALIFKA-HUB/squircle
            </a>
            <a
              href={GITHUB_SKILL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
            >
              skills/squircle/SKILL.md
            </a>
            <a
              href={GITHUB_README_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
            >
              #readme
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
