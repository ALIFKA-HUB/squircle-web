import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, X } from '@phosphor-icons/react';
import {
  BENTO_DISCOVERY_POINTS,
  BENTO_FLAT_NOTE,
  BENTO_SPECTRUM_TRIO,
  HARD_GATES_ACCEPTED,
  HARD_GATES_BANNED,
  REPO_SIGNAL_CHIPS,
  REVISION_TRACE,
  RUBRIC_ROWS,
  WORKFLOW_SCENARIOS,
  WORKFLOW_STEPS,
} from '../data/workflow';
import { IconPicture } from './IconPicture';
import { SectionReveal } from './SectionReveal';

export function WorkflowSimulator() {
  const prefersReduced = useReducedMotion();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<'A' | 'B' | 'C'>('A');

  const scenario = WORKFLOW_SCENARIOS[scenarioIdx];
  const activeStep = WORKFLOW_STEPS[stepIdx];

  function handleScenarioChange(index: number) {
    setScenarioIdx(index);
    setPickedOption('A');
  }

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="section-dot-rig studio-seam relative overflow-hidden scroll-mt-14 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="studio-dot-matrix pointer-events-none absolute inset-0"
      />
      <SectionReveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Inline Example Run Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="workflow-heading"
              className="text-[clamp(1.875rem,3.2vw,2.5rem)] font-semibold leading-[1.10] tracking-[-0.03em]"
            >
              <span className="text-[#8E8E93]">From repo read to review,</span>{' '}
              <span className="text-[#F4F3EE]">every pass is structured</span>
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-[15.5px] leading-[1.55] text-[#8E8E93] sm:text-[17px]">
              Trace one real session across three visual spectrums before grabbing a starter prompt in Quickstart.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose example run"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-xl border border-white/[0.08] bg-[#121215] p-1"
          >
            {WORKFLOW_SCENARIOS.map((item, idx) => {
              const isActive = idx === scenarioIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleScenarioChange(idx)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                    isActive ? 'text-[#F4F3EE]' : 'text-[#8E8E93] hover:text-[#F4F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workflow-scenario-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-[#222228]"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Part A: Monolithic Simulator Shell with Flush 4-Column Hairline Step Rail */}
        <div className="bento-card mt-8 overflow-hidden rounded-3xl">
          {/* Flush Top 4-Step Hairline Rail */}
          <div
            role="tablist"
            aria-label="Workflow steps"
            className="grid grid-cols-2 border-b border-white/[0.08] bg-[#131317] lg:grid-cols-4"
          >
            {WORKFLOW_STEPS.map((step, idx) => {
              const isActive = idx === stepIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStepIdx(idx)}
                  className={`relative flex cursor-pointer flex-col items-start gap-1 border-white/[0.08] px-4 py-3.5 text-left transition-colors duration-150 sm:px-5 sm:py-4 ${
                    idx % 2 === 1 ? 'border-l' : ''
                  } ${idx >= 2 ? 'border-t lg:border-t-0' : ''} ${
                    idx > 0 ? 'lg:border-l' : ''
                  } ${
                    isActive
                      ? 'bg-[#17171D] text-[#F4F3EE]'
                      : 'text-[#8E8E93] hover:bg-[#16161B] hover:text-[#F4F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workflow-step-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#FF4F2B]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-medium tabular-nums ${
                        isActive ? 'text-[#FF4F2B]' : 'text-[#82828A]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="truncate font-mono text-[10.5px] text-[#82828A]">
                      {step.refFile}
                    </span>
                  </div>
                  <span className="text-[13.5px] font-medium leading-[1.25] tracking-[-0.01em]">
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Split Body: Structured Session Trace + Live Real Asset Stage */}
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] lg:grid-cols-[1.06fr_0.94fr] lg:divide-x lg:divide-y-0">
            {/* Left Panel: Structured Session Trace */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                  <span className="font-mono text-[12px] font-medium text-[#F4F3EE]">
                    {activeStep.number} / {activeStep.label}
                  </span>
                  <span className="font-mono text-[11.5px] text-[#82828A] tabular-nums">
                    {scenario.name} / {scenario.spectrumLabel}
                  </span>
                </div>

                {stepIdx === 0 && (
                  <dl className="relative mt-5 space-y-3.5 pl-5 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-white/[0.10]">
                    {scenario.projectRead.map((row) => (
                      <div
                        key={row.label}
                        className="relative grid grid-cols-1 gap-0.5 sm:grid-cols-[96px_1fr] sm:gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-5 top-[7px] h-[7px] w-[7px] -translate-x-[1px] rounded-full border border-white/[0.28] bg-[#141418]"
                        />
                        <dt className="font-mono text-[12px] text-[#82828A]">{row.label}</dt>
                        <dd className="text-[14px] leading-[1.5] text-[#F4F3EE]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {stepIdx === 1 && (
                  <div className="mt-5">
                    <p className="text-[15px] font-medium leading-[1.4] text-[#F4F3EE]">
                      {scenario.discoveryQuestion}
                    </p>
                    <div className="mt-3.5 space-y-2">
                      {scenario.discoveryOptions.map((opt) => {
                        const selected = pickedOption === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setPickedOption(opt.key)}
                            className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-colors duration-150 ${
                              selected
                                ? 'border-[#FF4F2B]/45 bg-[#16161A]'
                                : 'border-white/[0.08] bg-[#0B0B0D] hover:border-white/[0.16]'
                            }`}
                          >
                            <span
                              className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11.5px] font-medium ${
                                selected
                                  ? 'bg-[#FF4F2B] text-[#0B0B0D]'
                                  : 'bg-[#222228] text-[#8E8E93]'
                              }`}
                            >
                              {opt.key}
                            </span>
                            <span className="min-w-0">
                              <span className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-[#F4F3EE]">
                                <span>{opt.label}</span>
                                {opt.recommended && (
                                  <span className="font-mono text-[11px] font-normal text-[#FF4F2B]">
                                    Recommended
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 block text-[12.5px] leading-[1.45] text-[#8E8E93]">
                                {opt.detail}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3.5 text-[12.5px] leading-[1.5] text-[#82828A]">
                      Rationale: {scenario.discoveryWhy}
                    </p>
                  </div>
                )}

                {stepIdx === 2 && (
                  <div className="mt-5 space-y-5">
                    <dl className="space-y-2.5">
                      {scenario.lockSummary.map((row) => (
                        <div
                          key={row.label}
                          className="grid grid-cols-1 gap-0.5 sm:grid-cols-[100px_1fr] sm:gap-3"
                        >
                          <dt className="font-mono text-[12px] text-[#82828A]">{row.label}</dt>
                          <dd className="text-[13.5px] leading-[1.45] text-[#F4F3EE]">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="rounded-xl border border-white/[0.08] bg-[#0B0B0D] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[12px] text-[#8E8E93]">
                          Squircle review
                        </span>
                        <span className="font-mono text-[12px] font-medium text-[#D9F99D] tabular-nums">
                          {scenario.review.score} / {scenario.review.status}
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] leading-[1.5] text-[#8E8E93]">
                        {scenario.review.note} Revisions: {scenario.review.revisions}.
                      </p>
                    </div>
                  </div>
                )}

                {stepIdx === 3 && (
                  <div className="mt-5 space-y-4">
                    <p className="text-[14.5px] leading-[1.58] text-[#8E8E93]">
                      Once a Single Hero Card is approved, ask for a board upgrade in one sentence. Squircle carries forward the locked silhouette and skips discovery completely.
                    </p>
                    <div className="rounded-xl border border-white/[0.08] bg-[#0B0B0D] px-4 py-3.5">
                      <code className="font-mono text-[12.5px] text-[#F4F3EE]">
                        {scenario.upgradePrompt}
                      </code>
                    </div>
                    <p className="font-mono text-[12px] text-[#82828A]">
                      Anchor: Image 1 approved hero card / Zero re-interviewing
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                <span className="font-mono text-[12px] text-[#82828A] tabular-nums">
                  Step {stepIdx + 1} of {WORKFLOW_STEPS.length}
                </span>

                <button
                  type="button"
                  onClick={() => setStepIdx((prev) => (prev + 1) % WORKFLOW_STEPS.length)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#16161A] px-3.5 py-2 text-[13px] font-medium text-[#F4F3EE] transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.2] hover:bg-[#1C1C21] active:scale-[0.98]"
                >
                  <span>{stepIdx === WORKFLOW_STEPS.length - 1 ? 'Restart trace' : 'Next step'}</span>
                  <ArrowRight size={14} weight="regular" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Panel: Live Real Asset Stage */}
            <div className="flex flex-col justify-between gap-4 bg-[#0D0D10] p-6 sm:p-7">
              {stepIdx <= 1 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-6 py-4">
                  <div className="relative h-36 w-36 sm:h-44 sm:w-44">
                    <IconPicture
                      slug={scenario.slug}
                      alt={`${scenario.name} concept silhouette`}
                      variant="bare"
                      size={176}
                      sizesAttr="176px"
                      className={`h-full w-full object-contain transition-[filter,opacity] duration-300 ${
                        stepIdx === 0
                          ? 'opacity-45 grayscale brightness-75'
                          : 'opacity-85 contrast-105'
                      }`}
                    />
                  </div>
                  <div className="w-full max-w-sm">
                    <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#82828A]">
                      <span className="font-mono">Target palette</span>
                      <span className="font-mono">Soft Tactile Studio</span>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {scenario.palette.map((swatch) => (
                        <div key={swatch.hex} className="flex flex-col gap-1">
                          <span
                            className="h-7 w-full rounded-md border border-white/[0.12]"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[10.5px] text-[#82828A] tabular-nums">
                            {swatch.hex}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : stepIdx === 2 ? (
                <div className="flex flex-1 flex-col justify-between gap-5">
                  <div className="mx-auto aspect-square w-full max-w-[276px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D]">
                    <IconPicture
                      slug={scenario.slug}
                      alt={`${scenario.name} final Hero Ambient Card`}
                      variant="ambient"
                      size={512}
                      sizesAttr="276px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-end justify-center gap-6 border-t border-white/[0.08] pt-4">
                    {[
                      { size: 60, label: '60px' },
                      { size: 32, label: '32px' },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col items-center gap-1.5">
                        <div style={{ width: item.size, height: item.size }}>
                          <IconPicture
                            slug={scenario.slug}
                            alt={`${scenario.name} at ${item.label}`}
                            variant="bare"
                            size={item.size}
                            sizesAttr={`${item.size}px`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span className="font-mono text-[11px] text-[#82828A] tabular-nums">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : scenario.hasBoardAsset ? (
                <div className="flex flex-1 flex-col justify-center gap-3">
                  <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D]">
                    <picture className="block aspect-[4/3] w-full">
                      <source
                        type="image/avif"
                        srcSet="/assets/boards/01-nori-board-3x3-960.avif 960w, /assets/boards/01-nori-board-3x3-1448.avif 1448w"
                        sizes="(max-width: 1023px) 92vw, 480px"
                      />
                      <source
                        type="image/webp"
                        srcSet="/assets/boards/01-nori-board-3x3-960.webp 960w, /assets/boards/01-nori-board-3x3-1448.webp 1448w"
                        sizes="(max-width: 1023px) 92vw, 480px"
                      />
                      <img
                        src="/assets/boards/01-nori-board-3x3-960.webp"
                        alt="01-nori upgraded 3×3 Full Icon-System Board"
                        width={960}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </picture>
                  </div>
                  <p className="font-mono text-[11.5px] text-[#82828A]">
                    Real upgraded board generated from 01-nori.png with zero re-interviewing.
                  </p>
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center gap-5 py-4">
                  <div className="h-36 w-36 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D]">
                    <IconPicture
                      slug={scenario.slug}
                      alt={`${scenario.name} locked hero anchor`}
                      variant="ambient"
                      size={256}
                      sizesAttr="144px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="max-w-sm text-center">
                    <p className="text-[14.5px] font-medium text-[#F4F3EE]">
                      Hero anchor ready for 2×2, 2×3, or 3×3 upgrade
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#8E8E93]">
                      {scenario.name} currently ships as a single hero card in this repo. Run the upgrade prompt in your agent to produce its matched system board.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Part B: Border-Collapsed 1px Spec-Sheet Bento Monolith (zero glass blur, zero filled bars) */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] shadow-[0_24px_48px_-28px_rgba(0,0,0,0.78)]">
          <div className="grid grid-cols-1 gap-px lg:grid-cols-12">
            {/* Row 1, Tile 1 (7 cols): Repo read and focused discovery */}
            <article className="spec-cell flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1.15fr_0.85fr] sm:items-center">
                <div>
                  <h3 className="text-[20px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#F4F3EE]">
                    Repo read and focused discovery
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#8E8E93]">
                    Squircle inspects your project before asking a single question, then narrows direction fast.
                  </p>

                  {/* Workspace Signal Chips Micro-UI */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {REPO_SIGNAL_CHIPS.map((chip, idx) => (
                      <motion.span
                        key={chip}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={
                          prefersReduced
                            ? { duration: 0.01 }
                            : { duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }
                        }
                        className="rounded-md border border-white/[0.09] bg-[#0B0B0D] px-2 py-1 font-mono text-[11px] text-[#8E8E93]"
                      >
                        {chip}
                      </motion.span>
                    ))}
                    <span className="rounded-md border border-[#FF4F2B]/40 bg-[#16161A] px-2 py-1 font-mono text-[11px] text-[#FF4F2B]">
                      5-line read
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {BENTO_DISCOVERY_POINTS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-[#F4F3EE]"
                      >
                        <Check
                          size={14}
                          weight="bold"
                          className="mt-1 shrink-0 text-[#D9F99D]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-center rounded-2xl border border-white/[0.06] bg-[#0B0B0D] p-5 sm:p-6">
                  <div className="grid grid-cols-2 items-center gap-3">
                    <div className="col-span-2 flex justify-center">
                      <div className="h-[72px] w-[72px] sm:h-[78px] sm:w-[78px]">
                        <IconPicture
                          slug="02-milo"
                          alt="Milo bare squircle icon"
                          variant="bare"
                          size={156}
                          sizesAttr="78px"
                          className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                        />
                      </div>
                    </div>
                    <div className="h-[68px] w-[68px] sm:h-[74px] sm:w-[74px]">
                      <IconPicture
                        slug="06-pip"
                        alt="Pip bare squircle icon"
                        variant="bare"
                        size={148}
                        sizesAttr="74px"
                        className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                    <div className="h-[68px] w-[68px] sm:h-[74px] sm:w-[74px]">
                      <IconPicture
                        slug="13-drift"
                        alt="Drift bare squircle icon"
                        variant="bare"
                        size={148}
                        sizesAttr="74px"
                        className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Row 1, Tile 2 (5 cols): Three visual spectrums, plus flat 2D on request */}
            <article className="spec-cell flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <h3 className="text-[20px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#F4F3EE]">
                  Three visual spectrums, plus flat 2D on request
                </h3>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {BENTO_SPECTRUM_TRIO.map((sample) => (
                    <div key={sample.slug} className="flex flex-col items-center text-center">
                      <div className="aspect-square w-full rounded-2xl border border-white/[0.06] bg-[#0B0B0D] p-2.5 sm:p-3">
                        <IconPicture
                          slug={sample.slug}
                          alt={`${sample.label} ${sample.spectrum.toLowerCase()} icon in Soft Tactile Studio finish`}
                          variant="bare"
                          size={144}
                          sizesAttr="96px"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span className="mt-2 text-[13px] font-medium text-[#F4F3EE]">
                        {sample.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#82828A]">
                        {sample.spectrum}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-white/[0.08] pt-4 text-[13px] leading-[1.55] text-[#8E8E93]">
                {BENTO_FLAT_NOTE}
              </p>
            </article>

            {/* Row 2, Tile 3 (5 cols): 85+/100 multiscale rubric + pass/fail revision trace */}
            <article className="spec-cell flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[20px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#F4F3EE]">
                    85+/100 multiscale rubric
                  </h3>
                  <span className="font-mono text-[11.5px] text-[#82828A] tabular-nums">
                    1024 / 180 / 60 / 32px
                  </span>
                </div>

                <dl className="mt-5 divide-y divide-white/[0.06] border-y border-white/[0.06]">
                  {RUBRIC_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-[13.5px]"
                    >
                      <dt className="text-[#8E8E93]">{row.label}</dt>
                      <dd className="shrink-0 font-mono text-[13.5px] font-medium text-[#F4F3EE] tabular-nums">
                        {row.weight}
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-baseline justify-between gap-4 py-2.5 text-[13.5px]">
                    <dt className="font-medium text-[#F4F3EE]">Total</dt>
                    <dd className="shrink-0 font-mono text-[13.5px] font-medium text-[#D9F99D] tabular-nums">
                      100
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Warp-inspired Monospace Revision Loop Micro-Trace (zero filled bars) */}
              <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-3.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#82828A]">
                  <span>Sample revision loop</span>
                  <span className="tabular-nums">Max 2 auto-passes</span>
                </div>
                <div className="mt-2.5 divide-y divide-white/[0.06]">
                  {REVISION_TRACE.map((row) => {
                    const isFail = row.status === 'fail';
                    return (
                      <div
                        key={row.pass}
                        className="flex items-center justify-between gap-3 py-1.5 font-mono text-[11.5px] tabular-nums first:pt-0 last:pb-0"
                      >
                        <span
                          className={`shrink-0 whitespace-nowrap ${
                            isFail ? 'text-[#82828A]' : 'text-[#F4F3EE]'
                          }`}
                        >
                          {row.pass}
                        </span>
                        <span className="min-w-0 truncate text-[#82828A]">{row.note}</span>
                        <span className="flex shrink-0 items-center gap-2">
                          <span
                            className={
                              isFail
                                ? 'text-[#82828A] line-through decoration-white/30'
                                : 'text-[#D9F99D]'
                            }
                          >
                            {row.status}
                          </span>
                          <span className={isFail ? 'text-[#82828A]' : 'font-medium text-[#F4F3EE]'}>
                            {row.score}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* Row 2, Tile 4 (7 cols): Overriding hard gates with Anti-CGI rejection ledger */}
            <article className="spec-cell flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1.25fr_0.75fr] sm:items-center">
                <div>
                  <h3 className="text-[20px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#F4F3EE]">
                    Overriding hard gates
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.52] text-[#8E8E93]">
                    Outputs that trip any gate are rejected before delivery, even if the base score passes.
                  </p>

                  {/* Accepted vs Struck-Out Rejection Ledger */}
                  <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-4">
                    <ul className="space-y-2" aria-label="Enforced quality checks">
                      {HARD_GATES_ACCEPTED.map((gate) => (
                        <li
                          key={gate}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-[#F4F3EE]"
                        >
                          <Check
                            size={14}
                            weight="bold"
                            className="mt-0.5 shrink-0 text-[#D9F99D]"
                            aria-hidden="true"
                          />
                          <span>{gate}</span>
                        </li>
                      ))}
                    </ul>

                    <ul
                      className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-3"
                      aria-label="Rejected hardware and clutter tropes"
                    >
                      {HARD_GATES_BANNED.map((trope) => (
                        <li
                          key={trope}
                          className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#82828A]"
                        >
                          <X
                            size={13}
                            weight="bold"
                            className="mt-0.5 shrink-0 text-[#82828A]"
                            aria-hidden="true"
                          />
                          <span className="line-through decoration-white/25">{trope}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-white/[0.06] bg-[#0B0B0D] p-5 sm:p-6">
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-[76px] w-[76px] sm:h-[82px] sm:w-[82px]">
                      <IconPicture
                        slug="15-pulse"
                        alt="Pulse bare squircle icon"
                        variant="bare"
                        size={164}
                        sizesAttr="82px"
                        className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                    <div className="h-[76px] w-[76px] sm:h-[82px] sm:w-[82px]">
                      <IconPicture
                        slug="18-warp"
                        alt="Warp bare squircle icon"
                        variant="bare"
                        size={164}
                        sizesAttr="82px"
                        className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                  </div>

                  <div className="flex w-full items-center justify-center gap-5 border-t border-white/[0.06] pt-4">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8">
                        <IconPicture
                          slug="15-pulse"
                          alt="Pulse at 32px scale"
                          variant="bare"
                          size={32}
                          sizesAttr="32px"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="h-8 w-8">
                        <IconPicture
                          slug="18-warp"
                          alt="Warp at 32px scale"
                          variant="bare"
                          size={32}
                          sizesAttr="32px"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#82828A] tabular-nums">
                      32px check
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
