import { useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  BracketsCurly,
  Check,
  Code,
  CursorClick,
  Minus,
  Sparkle,
  TerminalWindow,
} from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { AGENT_TABS, SCOPE_BOUNDARIES, type AgentIconKey, type AgentTab } from '../data/agents';
import { ICON_BY_SLUG } from '../data/icons';
import { GITHUB_SKILL_URL } from '../lib/site';
import { CopyCommandBar } from './CopyCommandBar';
import { IconPicture } from './IconPicture';
import { SectionReveal } from './SectionReveal';

const AGENT_ICON_MAP: Record<AgentIconKey, typeof TerminalWindow> = {
  terminal: TerminalWindow,
  code: Code,
  cursor: CursorClick,
  brackets: BracketsCurly,
  sparkle: Sparkle,
};

export function AgentCompatibility() {
  const [activeId, setActiveId] = useState<AgentTab['id']>(AGENT_TABS[0].id);
  const prefersReduced = useReducedMotion();

  const activeIndex = AGENT_TABS.findIndex((tab) => tab.id === activeId);
  const activeAgent = AGENT_TABS[activeIndex >= 0 ? activeIndex : 0];
  const previewIcon = ICON_BY_SLUG[activeAgent.previewSlug];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % AGENT_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + AGENT_TABS.length) % AGENT_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = AGENT_TABS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nextTab = AGENT_TABS[nextIndex];
    setActiveId(nextTab.id);
    const nextButton = document.getElementById(`agent-tab-${nextTab.id}`);
    nextButton?.focus();
  }

  return (
    <section
      id="agents"
      aria-labelledby="agents-heading"
      className="section-blueprint-rig studio-seam relative overflow-hidden scroll-mt-14 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="studio-coord-grid pointer-events-none absolute inset-0"
      />
      <SectionReveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#82828A]">
            STANDALONE AGENT SKILL
          </p>
          <h2
            id="agents-heading"
            className="mt-3 text-[clamp(1.875rem,3.2vw,2.5rem)] font-semibold leading-[1.10] tracking-[-0.03em]"
          >
            <span className="text-[#8E8E93]">Install once and run inside</span>{' '}
            <span className="text-[#F4F3EE]">your coding agent</span>
          </h2>
          <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.55] tracking-[-0.005em] text-[#8E8E93] sm:text-[17px]">
            One standalone Markdown skill wired directly to the raster image generator inside your workspace.
          </p>
        </div>

        {/* Split Interactive Integration Stage */}
        <div
          id={`agent-panel-${activeAgent.id}`}
          role="tabpanel"
          aria-labelledby={`agent-tab-${activeAgent.id}`}
          className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[1.08fr_0.92fr]"
        >
          {/* Left Panel: Live Coding-Agent Skill Session Terminal */}
          <div className="bento-card flex flex-col overflow-hidden rounded-3xl">
            {/* Monochrome Terminal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#141418] px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/[0.16]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
                </div>
                <span className="truncate font-mono text-[12px] text-[#8E8E93]">
                  {activeAgent.sessionHandle}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full border border-[#FF4F2B]/35 bg-[#1C1C21] px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-[#FF4F2B]">
                {activeAgent.trigger}
              </span>
            </div>

            {/* Recessed Terminal Body */}
            <div className="flex flex-1 flex-col justify-between gap-5 bg-[#0B0B0D] p-5 sm:p-6">
              <motion.div
                key={activeAgent.id}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                }
                className="flex flex-col gap-5"
              >
                {/* Prompt Input Line */}
                <div className="rounded-xl border border-white/[0.08] bg-[#121215] px-3.5 py-2.5">
                  <div className="flex items-start gap-2.5 font-mono text-[12.5px] leading-[1.55]">
                    <span className="select-none font-medium text-[#FF4F2B]" aria-hidden="true">
                      &gt;
                    </span>
                    <span className="break-words text-[#F4F3EE]">{activeAgent.sampleInvoke}</span>
                  </div>
                </div>

                {/* Structured Skill Execution Trace */}
                <ol className="space-y-3.5 pl-0.5" aria-label={`Example ${activeAgent.label} run trace`}>
                  {activeAgent.trace.map((step) => (
                    <li key={step.call} className="font-mono text-[12.5px] leading-[1.5]">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            step.accent ? 'bg-[#D9F99D]' : 'bg-[#F4F3EE]/70'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-medium text-[#F4F3EE]">{step.call}</span>
                      </div>
                      <div className="mt-0.5 flex items-start gap-2 pl-4 text-[12px] text-[#8E8E93]">
                        <span className="select-none text-white/25" aria-hidden="true">
                          └
                        </span>
                        <span className={step.accent ? 'text-[#D9F99D]' : 'text-[#8E8E93]'}>
                          {step.detail}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>

              {/* Anchored Real Output Preview Strip */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121215] p-3.5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="h-12 w-12 shrink-0 rounded-xl border border-white/[0.08] bg-[#0B0B0D] p-1">
                    <IconPicture
                      slug={activeAgent.previewSlug}
                      alt={`${previewIcon?.name ?? activeAgent.label} generated bare squircle output`}
                      variant="bare"
                      size={48}
                      sizesAttr="48px"
                      className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[12.5px] font-medium text-[#F4F3EE]">
                      {activeAgent.outputFile}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] text-[#8E8E93]">
                      {previewIcon ? `${previewIcon.name} / ${previewIcon.spectrumLabel}` : activeAgent.label}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg border border-white/[0.08] bg-[#16161A] px-2.5 py-1 font-mono text-[11px] text-[#8E8E93] tabular-nums">
                  {activeAgent.outputFormat}
                </span>
              </div>
            </div>

            {/* Concise Runtime Footer */}
            <div className="border-t border-white/[0.08] bg-[#121215] px-5 py-3.5 sm:px-6">
              <p className="text-[13px] leading-[1.52] text-[#8E8E93]">
                {activeAgent.runtimeNote}
              </p>
            </div>
          </div>

          {/* Right Panel: Install + Invoke + Pure Image-Gen Scope */}
          <div className="bento-card flex flex-col justify-between gap-5 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#F4F3EE]">
                  {activeAgent.label}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#8E8E93]">
                  {activeAgent.tip}
                </p>
              </div>

              <div>
                <p className="mb-2 text-[12.5px] font-medium text-[#8E8E93]">Install globally</p>
                <CopyCommandBar command={activeAgent.installCommand} compact />
              </div>

              <div>
                <p className="mb-2 text-[12.5px] font-medium text-[#8E8E93]">Invoke in chat</p>
                <CopyCommandBar command={activeAgent.sampleInvoke} prefix=">" compact />
              </div>

              <div>
                <a
                  href={GITHUB_SKILL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#16161A] px-3.5 py-2 text-[13px] font-medium text-[#F4F3EE] transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.22] hover:bg-[#1C1C21] active:scale-[0.98]"
                >
                  <span>Read SKILL.md</span>
                  <ArrowUpRight size={14} weight="bold" className="text-[#8E8E93]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-5">
              <p className="text-[13px] font-medium text-[#F4F3EE]">Pure image-gen scope</p>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <ul className="space-y-2.5" aria-label="Included in Squircle">
                  {SCOPE_BOUNDARIES.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] leading-[1.48] text-[#8E8E93]"
                    >
                      <Check
                        size={14}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-[#D9F99D]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="space-y-2.5" aria-label="Excluded from Squircle">
                  {SCOPE_BOUNDARIES.excluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13px] leading-[1.48] text-[#82828A]"
                    >
                      <Minus
                        size={14}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-[#82828A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 5-Agent Bottom Dock */}
        <div
          role="tablist"
          aria-label="Choose coding agent"
          className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-5 md:overflow-visible md:pb-0"
        >
          {AGENT_TABS.map((tab, index) => {
            const isActive = tab.id === activeAgent.id;
            const Icon = AGENT_ICON_MAP[tab.iconKey];

            return (
              <button
                key={tab.id}
                id={`agent-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={isActive ? `agent-panel-${tab.id}` : undefined}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className="relative flex min-w-[164px] shrink-0 cursor-pointer flex-col gap-2 rounded-xl border border-white/[0.08] bg-[#121215] px-4 py-3.5 text-left transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.16] hover:bg-[#16161A] active:scale-[0.98] md:min-w-0"
              >
                {isActive && (
                  <motion.span
                    layoutId="agent-dock-active"
                    transition={
                      prefersReduced
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-0 rounded-xl border border-white/[0.22] bg-[#1C1C21]"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${
                      isActive
                        ? 'border-white/[0.16] bg-[#222228] text-[#F4F3EE]'
                        : 'border-white/[0.08] bg-[#16161A] text-[#8E8E93]'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon size={15} weight={isActive ? 'bold' : 'regular'} />
                  </span>
                  <span
                    className={`font-mono text-[11.5px] ${
                      isActive ? 'text-[#FF4F2B]' : 'text-[#82828A]'
                    }`}
                  >
                    {tab.trigger}
                  </span>
                </div>
                <span
                  className={`relative z-10 text-[13.5px] font-medium leading-[1.25] tracking-[-0.01em] ${
                    isActive ? 'text-[#F4F3EE]' : 'text-[#8E8E93]'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </SectionReveal>
    </section>
  );
}
