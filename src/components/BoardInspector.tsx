import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { CaretLeft, CaretRight, Check, GridFour, Slideshow } from '@phosphor-icons/react';
import { BOARD_MODES, BOARD_PANELS, NORI_SWATCHES, type BoardPanel } from '../data/board';
import { copyTextSafely } from './CopyCommandBar';
import { SectionReveal } from './SectionReveal';

type BoardViewMode = 'rail' | 'grid';

const TOTAL_SLIDES = BOARD_PANELS.length + 1; // 0 = Full 3x3 Sheet, 1..9 = Panels 01..09
const CARD_WIDTH = 388;
const CARD_GAP = 64;
const CARD_STRIDE = CARD_WIDTH + CARD_GAP;

interface CardMediaProps {
  slideIndex: number;
  panel: BoardPanel | null;
  isActive: boolean;
  copiedHex: string | null;
  onCopyHex: (hex: string) => void;
  onJumpToSlide: (index: number) => void;
  onOpenGrid: () => void;
}

function BoardSlideBody({
  slideIndex,
  panel,
  isActive,
  copiedHex,
  onCopyHex,
  onJumpToSlide,
  onOpenGrid,
}: CardMediaProps) {
  if (!panel) {
    return (
      <>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D]">
          <picture className="block h-full w-full select-none">
            <source
              type="image/avif"
              srcSet="/assets/boards/01-nori-board-3x3-960.avif 960w, /assets/boards/01-nori-board-3x3-1448.avif 1448w"
              sizes="(max-width: 639px) 84vw, 412px"
            />
            <source
              type="image/webp"
              srcSet="/assets/boards/01-nori-board-3x3-960.webp 960w, /assets/boards/01-nori-board-3x3-1448.webp 1448w"
              sizes="(max-width: 639px) 84vw, 412px"
            />
            <img
              src="/assets/boards/01-nori-board-3x3-960.webp"
              alt="01-nori full 3×3 Icon-System Board showing panels 01 through 09"
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </picture>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2.5 px-2 pb-1 pt-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono text-[11px] font-medium tabular-nums ${
                  isActive ? 'text-[#FF4F2B]' : 'text-[#82828A]'
                }`}
              >
                00 / Overview
              </span>
              <span className="font-mono text-[10.5px] text-[#82828A] tabular-nums">
                4:3 · 9 matched panels
              </span>
            </div>
            <h3 className="mt-1 text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#F4F3EE]">
              Full 3×3 System Sheet
            </h3>
            <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.48] text-[#8E8E93]">
              Generated in one pass from 01-nori.png with locked silhouette proportions across every panel.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onJumpToSlide(1);
              }}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-medium text-[#F4F3EE] transition-colors hover:text-[#FF4F2B]"
            >
              <span>Start at 01 Hero</span>
              <CaretRight size={12} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenGrid();
              }}
              className="cursor-pointer font-mono text-[11px] text-[#82828A] transition-colors hover:text-[#F4F3EE]"
            >
              Inspect full grid
            </button>
          </div>
        </div>
      </>
    );
  }

  const panelIdx = slideIndex - 1;
  return (
    <>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D]">
        <picture className="block h-full w-full select-none">
          <source type="image/avif" srcSet={`/assets/boards/panels/${panel.number}.avif`} />
          <source type="image/webp" srcSet={`/assets/boards/panels/${panel.number}.webp`} />
          <img
            src={`/assets/boards/panels/${panel.number}.webp`}
            alt={`Panel ${panel.number}: ${panel.title}`}
            width={468}
            height={348}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </picture>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2.5 px-2 pb-1 pt-3">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] font-medium tabular-nums ${
                isActive ? 'text-[#FF4F2B]' : 'text-[#82828A]'
              }`}
            >
              {panel.number} / {panel.shortLabel}
            </span>
            <span className="font-mono text-[10.5px] text-[#82828A] tabular-nums">
              Panel {panel.number} of 09
            </span>
          </div>
          <h3 className="mt-1 text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#F4F3EE]">
            {panel.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.48] text-[#8E8E93]">
            {panel.description}
          </p>
        </div>

        {panel.number === '05' ? (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-2">
            {NORI_SWATCHES.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCopyHex(swatch.hex);
                  }}
                  aria-label={`Copy ${swatch.name} color ${swatch.hex}`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#0B0B0D] px-1.5 py-0.5 font-mono text-[10.5px] text-[#8E8E93] transition-colors hover:border-white/[0.2] hover:text-[#F4F3EE]"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-[3px] border border-white/[0.18]"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className={isCopied ? 'text-[#D9F99D]' : 'tabular-nums'}>
                    {isCopied ? 'Copied' : swatch.hex}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-2 font-mono text-[10.5px] text-[#82828A]">
            <span>
              Row {Math.floor(panelIdx / 3) + 1} · Col {(panelIdx % 3) + 1}
            </span>
            <span>Identity locked</span>
          </div>
        )}
      </div>
    </>
  );
}

interface Sticky3DCardProps {
  index: number;
  panel: BoardPanel | null;
  activeProgress: MotionValue<number>;
  isActive: boolean;
  copiedHex: string | null;
  onCopyHex: (hex: string) => void;
  onJumpToSlide: (index: number) => void;
  onOpenGrid: () => void;
}

function Sticky3DCard({
  index,
  panel,
  activeProgress,
  isActive,
  copiedHex,
  onCopyHex,
  onJumpToSlide,
  onOpenGrid,
}: Sticky3DCardProps) {
  // Distance from focal center: 0 = sharp center, +-1 = neighboring 3D tilted + blurred
  const dist = useTransform(activeProgress, (p) => index - p);
  const rotateY = useTransform(dist, [-2.2, -1, 0, 1, 2.2], [26, 16, 0, -16, -26]);
  const scale = useTransform(dist, [-2.2, -1, 0, 1, 2.2], [0.78, 0.86, 1, 0.86, 0.78]);
  const y = useTransform(dist, [-2.2, -1, 0, 1, 2.2], [20, 8, 0, 8, 20]);
  const opacity = useTransform(dist, [-2.4, -1.05, 0, 1.05, 2.4], [0.14, 0.52, 1, 0.52, 0.14]);
  const filter = useTransform(
    dist,
    [-2.2, -1.05, -0.26, 0, 0.26, 1.05, 2.2],
    [
      'blur(6px)',
      'blur(3px)',
      'blur(0px)',
      'blur(0px)',
      'blur(0px)',
      'blur(3px)',
      'blur(6px)',
    ]
  );

  return (
    <motion.article
      data-slide-idx={index}
      onClick={() => {
        if (!isActive) onJumpToSlide(index);
      }}
      style={{
        width: CARD_WIDTH,
        rotateY,
        scale,
        y,
        opacity,
        filter,
        transformPerspective: 1200,
        transformStyle: 'preserve-3d',
        willChange: 'transform, opacity, filter',
      }}
      className={`bento-card relative flex shrink-0 flex-col overflow-hidden rounded-3xl p-2.5 transition-[border-color,box-shadow] duration-200 ${
        isActive
          ? 'z-20 border-white/[0.24] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(244,243,238,0.14)]'
          : 'z-10 cursor-pointer border-white/[0.08]'
      }`}
    >
      {/* Crisp 2px Signal Vermilion top focal edge strictly on the centered active card */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-[#FF4F2B] transition-opacity duration-200 ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <BoardSlideBody
        slideIndex={index}
        panel={panel}
        isActive={isActive}
        copiedHex={copiedHex}
        onCopyHex={onCopyHex}
        onJumpToSlide={onJumpToSlide}
        onOpenGrid={onOpenGrid}
      />
    </motion.article>
  );
}

interface TelemetryBarProps {
  activeSlide: number;
  copiedHex: string | null;
  prefersReduced: boolean;
  progressScale?: MotionValue<number>;
  onJumpToSlide: (index: number) => void;
  onCopyHex: (hex: string) => void;
}

function BoardTelemetryBar({
  activeSlide,
  copiedHex,
  prefersReduced,
  progressScale,
  onJumpToSlide,
  onCopyHex,
}: TelemetryBarProps) {
  const pillListRef = useRef<HTMLDivElement | null>(null);
  const pillBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const list = pillListRef.current;
    const btn = pillBtnRefs.current[activeSlide];
    if (!list || !btn) return;
    const targetLeft = btn.offsetLeft - list.clientWidth / 2 + btn.offsetWidth / 2;
    list.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [activeSlide, prefersReduced]);

  const activePanelNumberLabel =
    activeSlide === 0 ? '00 / 09' : `${BOARD_PANELS[activeSlide - 1].number} / 09`;

  return (
    <div className="bento-card relative overflow-hidden rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3">
      {/* Continuous scroll progress hairline driven directly by MotionValue (zero re-renders) */}
      {progressScale && (
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#FF4F2B]"
        />
      )}

      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          {/* Interactive 3x3 Position Minimap */}
          <div className="flex shrink-0 items-center gap-3">
            <div
              role="group"
              aria-label="3x3 board position minimap"
              className="grid grid-cols-3 gap-[3px] rounded-xl border border-white/[0.1] bg-[#0B0B0D] p-1.5"
            >
              {BOARD_PANELS.map((panel, idx) => {
                const isCellActive = activeSlide === idx + 1;
                const isOverview = activeSlide === 0;
                return (
                  <button
                    key={panel.number}
                    type="button"
                    onClick={() => onJumpToSlide(idx + 1)}
                    aria-label={`Jump to panel ${panel.number}: ${panel.title}`}
                    aria-pressed={isCellActive}
                    className={`h-2.5 w-3.5 cursor-pointer rounded-[2px] transition-colors duration-150 ${
                      isCellActive
                        ? 'bg-[#FF4F2B]'
                        : isOverview
                          ? 'bg-[#F4F3EE]/35 hover:bg-[#F4F3EE]/65'
                          : 'bg-white/[0.12] hover:bg-white/[0.32]'
                    }`}
                  />
                );
              })}
            </div>
            <div className="hidden sm:block">
              <p className="font-mono text-[11.5px] font-medium text-[#F4F3EE] tabular-nums">
                {activePanelNumberLabel}
              </p>
              <p className="font-mono text-[10.5px] text-[#82828A]">
                {activeSlide === 0 ? 'Full sheet' : BOARD_PANELS[activeSlide - 1].shortLabel}
              </p>
            </div>
          </div>

          {/* Scrollable 00..09 Pill Jump Rail with soft dual-edge fade */}
          <div
            ref={pillListRef}
            role="tablist"
            aria-label="Jump to a board panel"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, #000 4%, #000 94%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, #000 4%, #000 94%, transparent 100%)',
            }}
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-0.5 pl-3 pr-6"
          >
            <button
              ref={(el) => {
                pillBtnRefs.current[0] = el;
              }}
              type="button"
              role="tab"
              aria-selected={activeSlide === 0}
              onClick={() => onJumpToSlide(0)}
              className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors duration-150 ${
                activeSlide === 0
                  ? 'border-[#FF4F2B]/45 text-[#F4F3EE]'
                  : 'border-white/[0.08] bg-[#0B0B0D] text-[#8E8E93] hover:border-white/[0.16] hover:text-[#F4F3EE]'
              }`}
            >
              {activeSlide === 0 && (
                <motion.span
                  layoutId="board-panel-pill"
                  transition={
                    prefersReduced
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 380, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-[#222228]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1">
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    activeSlide === 0 ? 'text-[#FF4F2B]' : 'text-[#82828A]'
                  }`}
                >
                  00
                </span>
                <span>Full</span>
              </span>
            </button>

            {BOARD_PANELS.map((panel, idx) => {
              const slideIdx = idx + 1;
              const isActive = activeSlide === slideIdx;
              return (
                <button
                  key={panel.number}
                  ref={(el) => {
                    pillBtnRefs.current[slideIdx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onJumpToSlide(slideIdx)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'border-[#FF4F2B]/45 text-[#F4F3EE]'
                      : 'border-white/[0.08] bg-[#0B0B0D] text-[#8E8E93] hover:border-white/[0.16] hover:text-[#F4F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="board-panel-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#222228]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[#FF4F2B]' : 'text-[#82828A]'
                      }`}
                    >
                      {panel.number}
                    </span>
                    <span>{panel.shortLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Nori Swatch Copy Group */}
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
          {NORI_SWATCHES.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => onCopyHex(swatch.hex)}
                aria-label={`Copy ${swatch.name} color ${swatch.hex}`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0B0D] px-2 py-1 text-[11.5px] transition-[border-color,background-color,transform] duration-150 hover:border-white/[0.18] hover:bg-[#1C1C21] active:scale-[0.97]"
              >
                <span
                  className="h-3 w-3 rounded-[3px] border border-white/[0.16]"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-[#8E8E93] tabular-nums">
                  {isCopied ? (
                    <span className="inline-flex items-center gap-1 text-[#D9F99D]">
                      <Check size={10} weight="bold" aria-hidden="true" />
                      Copied
                    </span>
                  ) : (
                    swatch.hex
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface Sticky3DBoardRailProps {
  activeSlide: number;
  copiedHex: string | null;
  viewMode: BoardViewMode;
  onActiveSlideChange: (index: number) => void;
  onModeSwitch: (mode: BoardViewMode) => void;
  onCopyHex: (hex: string) => void;
}

function Sticky3DBoardRail({
  activeSlide,
  copiedHex,
  viewMode,
  onActiveSlideChange,
  onModeSwitch,
  onCopyHex,
}: Sticky3DBoardRailProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const lastReportedRef = useRef<number>(activeSlide);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 30,
    mass: 0.35,
  });

  const activeProgress = useTransform(smoothProgress, [0, 1], [0, TOTAL_SLIDES - 1]);
  const trackX = useTransform(activeProgress, (p) => -p * CARD_STRIDE);

  // Update activeSlide React state strictly when crossing integer panel boundaries
  useMotionValueEvent(activeProgress, 'change', (latest) => {
    const rounded = Math.max(0, Math.min(TOTAL_SLIDES - 1, Math.round(latest)));
    if (rounded !== lastReportedRef.current) {
      lastReportedRef.current = rounded;
      onActiveSlideChange(rounded);
    }
  });

  function jumpToSlide(targetIndex: number) {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
    lastReportedRef.current = clamped;
    onActiveSlideChange(clamped);

    const runway = runwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
    const targetY = runwayTop + (clamped / (TOTAL_SLIDES - 1)) * scrollable;
    window.scrollTo({ top: Math.round(targetY), behavior: 'smooth' });
  }

  return (
    <div ref={runwayRef} className="relative h-[420vh]">
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] max-h-[880px] flex-col justify-between gap-5 overflow-hidden py-6 lg:gap-6 lg:py-8">
        {/* Pinned Single-Row Header Bar */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <h2
                id="board-heading"
                className="text-[clamp(1.625rem,2.3vw,2.15rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
              >
                <span className="text-[#8E8E93]">One approved hero</span>{' '}
                <span className="text-[#F4F3EE]">becomes a 3×3 system board</span>
              </h2>
              <p className="mt-1.5 text-[14px] leading-[1.45] text-[#8E8E93]">
                Scroll down to glide through all nine panels in 3D focus, or jump via the 3×3 minimap.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                role="tablist"
                aria-label="Board view mode"
                className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#121215] p-1"
              >
                {(
                  [
                    { id: 'rail', label: 'Panel Rail', Icon: Slideshow },
                    { id: 'grid', label: 'Full 3×3', Icon: GridFour },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const isActive = viewMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onModeSwitch(id)}
                      className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                        isActive ? 'text-[#F4F3EE]' : 'text-[#8E8E93] hover:text-[#F4F3EE]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="board-view-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#222228]"
                          aria-hidden="true"
                        />
                      )}
                      <Icon
                        size={14}
                        weight={isActive ? 'bold' : 'regular'}
                        className="relative z-10"
                        aria-hidden="true"
                      />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5" role="group" aria-label="Scroll board panels">
                <button
                  type="button"
                  onClick={() => jumpToSlide(activeSlide - 1)}
                  disabled={activeSlide === 0}
                  aria-label="Previous board slide"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-[#121215] text-[#F4F3EE] transition-[background-color,border-color,opacity,transform] duration-150 hover:border-white/[0.22] hover:bg-[#1C1C21] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <CaretLeft size={15} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToSlide(activeSlide + 1)}
                  disabled={activeSlide === TOTAL_SLIDES - 1}
                  aria-label="Next board slide"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-[#121215] text-[#F4F3EE] transition-[background-color,border-color,opacity,transform] duration-150 hover:border-white/[0.22] hover:bg-[#1C1C21] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <CaretRight size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Center 3D Perspective Focus Stage */}
        <div
          aria-label="Pinned 3D horizontal 3x3 icon system board rail"
          className="relative flex flex-1 items-center overflow-hidden"
          style={{ perspective: '1200px' }}
        >
          {/* Subtle studio light pool behind center focal card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(244, 243, 238, 0.065) 0%, transparent 70%)',
            }}
          />

          {/* Centered translating track */}
          <motion.div
            style={{
              x: trackX,
              marginLeft: -CARD_WIDTH / 2,
              gap: CARD_GAP,
            }}
            className="relative left-1/2 flex items-center"
          >
            <Sticky3DCard
              index={0}
              panel={null}
              activeProgress={activeProgress}
              isActive={activeSlide === 0}
              copiedHex={copiedHex}
              onCopyHex={onCopyHex}
              onJumpToSlide={jumpToSlide}
              onOpenGrid={() => onModeSwitch('grid')}
            />
            {BOARD_PANELS.map((panel, idx) => (
              <Sticky3DCard
                key={panel.number}
                index={idx + 1}
                panel={panel}
                activeProgress={activeProgress}
                isActive={activeSlide === idx + 1}
                copiedHex={copiedHex}
                onCopyHex={onCopyHex}
                onJumpToSlide={jumpToSlide}
                onOpenGrid={() => onModeSwitch('grid')}
              />
            ))}
          </motion.div>

          {/* Soft carbon edge vignettes framing the shallow depth-of-field edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 w-24 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/70 to-transparent lg:w-36"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 w-24 bg-gradient-to-l from-[#0B0B0D] via-[#0B0B0D]/70 to-transparent lg:w-36"
          />
        </div>

        {/* Pinned Bottom Minimap + Jump Pills + Swatches + Continuous Progress Bar */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <BoardTelemetryBar
            activeSlide={activeSlide}
            copiedHex={copiedHex}
            prefersReduced={false}
            progressScale={smoothProgress}
            onJumpToSlide={jumpToSlide}
            onCopyHex={onCopyHex}
          />
        </div>
      </div>
    </div>
  );
}

export function BoardInspector() {
  const prefersReduced = useReducedMotion() ?? false;
  const [viewMode, setViewMode] = useState<BoardViewMode>('rail');
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const [gridPanelIdx, setGridPanelIdx] = useState(0);
  const [isInspectingGrid, setIsInspectingGrid] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const timerRef = useRef<number | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const programmaticUntilRef = useRef<number>(0);
  const visibleSlidesRef = useRef<Set<number>>(new Set([0]));
  const dragRef = useRef<{ active: boolean; startX: number; startScroll: number; moved: boolean }>({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const useSticky3D = viewMode === 'rail' && isDesktop && !prefersReduced;

  // IntersectionObserver for the mobile / reduced-motion touch-snap rail fallback
  useEffect(() => {
    if (viewMode !== 'rail' || useSticky3D || !railRef.current) return;
    const root = railRef.current;
    const visible = visibleSlidesRef.current;
    visible.clear();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const raw = entry.target.getAttribute('data-slide-idx');
          if (raw === null) continue;
          const idx = Number(raw);
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            visible.add(idx);
          } else {
            visible.delete(idx);
          }
        }
        if (Date.now() < programmaticUntilRef.current || visible.size === 0) return;
        if (root.scrollLeft + root.clientWidth >= root.scrollWidth - 16) {
          setActiveSlide(TOTAL_SLIDES - 1);
          return;
        }
        setActiveSlide(Math.min(...visible));
      },
      { root, threshold: [0.55, 0.8] }
    );

    for (const node of slideRefs.current) {
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [viewMode, useSticky3D]);

  function scrollFallbackRailTo(index: number) {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    programmaticUntilRef.current = Date.now() + 650;
    setActiveSlide(clamped);
    if (clamped > 0) setGridPanelIdx(clamped - 1);

    const target = slideRefs.current[clamped];
    const rail = railRef.current;
    if (!target || !rail) return;
    const padLeft = parseFloat(window.getComputedStyle(rail).paddingLeft) || 16;
    rail.scrollTo({
      left: Math.max(0, target.offsetLeft - padLeft),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }

  function handleModeSwitch(nextMode: BoardViewMode) {
    setViewMode(nextMode);
    if (nextMode === 'grid') {
      if (activeSlide > 0) setGridPanelIdx(activeSlide - 1);
      setIsInspectingGrid(false);
    }
  }

  function handleRailPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !railRef.current) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: railRef.current.scrollLeft,
      moved: false,
    };
    railRef.current.style.scrollSnapType = 'none';
    railRef.current.style.cursor = 'grabbing';
  }

  function handleRailPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active || !railRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    if (dragRef.current.moved) {
      railRef.current.scrollLeft = dragRef.current.startScroll - dx;
    }
  }

  function endRailDrag() {
    if (!dragRef.current.active || !railRef.current) return;
    dragRef.current.active = false;
    railRef.current.style.scrollSnapType = '';
    railRef.current.style.cursor = '';
  }

  function selectGridPanel(index: number) {
    setGridPanelIdx(index);
    setActiveSlide(index + 1);
    setIsInspectingGrid(true);
  }

  async function handleCopyHex(hex: string) {
    const ok = await copyTextSafely(hex);
    if (!ok) return;
    setCopiedHex(hex);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedHex(null), 1500);
  }

  const activeGridPanel = BOARD_PANELS[gridPanelIdx];

  return (
    <section
      id="board"
      aria-labelledby="board-heading"
      className="section-board-rig studio-seam relative scroll-mt-14 border-t border-white/[0.06]"
    >
      {useSticky3D ? (
        /* Desktop: Pinned Vertical-to-Horizontal 3D Depth-of-Field Rail */
        <Sticky3DBoardRail
          activeSlide={activeSlide}
          copiedHex={copiedHex}
          viewMode={viewMode}
          onActiveSlideChange={(idx) => {
            setActiveSlide(idx);
            if (idx > 0) setGridPanelIdx(idx - 1);
          }}
          onModeSwitch={handleModeSwitch}
          onCopyHex={handleCopyHex}
        />
      ) : (
        /* Mobile / Reduced-Motion Touch-Snap Rail OR Full 3x3 Interactive Grid */
        <div className="pt-20 sm:pt-24 lg:pt-28">
          <SectionReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="board-heading"
                  className="text-[clamp(1.875rem,3.2vw,2.5rem)] font-semibold leading-[1.10] tracking-[-0.03em]"
                >
                  <span className="text-[#8E8E93]">One approved hero</span>{' '}
                  <span className="text-[#F4F3EE]">becomes a 3×3 system board</span>
                </h2>
                <p className="mt-3.5 max-w-[56ch] text-[15.5px] leading-[1.55] text-[#8E8E93] sm:text-[17px]">
                  Swipe through all nine matched panels built from an approved hero card, or switch to the full 3×3 sheet.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="tablist"
                  aria-label="Board view mode"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#121215] p-1"
                >
                  {(
                    [
                      { id: 'rail', label: 'Panel Rail', Icon: Slideshow },
                      { id: 'grid', label: 'Full 3×3', Icon: GridFour },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const isActive = viewMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleModeSwitch(id)}
                        className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                          isActive ? 'text-[#F4F3EE]' : 'text-[#8E8E93] hover:text-[#F4F3EE]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="board-view-pill"
                            transition={
                              prefersReduced
                                ? { duration: 0.01 }
                                : { type: 'spring', stiffness: 380, damping: 32 }
                            }
                            className="absolute inset-0 rounded-lg bg-[#222228]"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          size={14}
                          weight={isActive ? 'bold' : 'regular'}
                          className="relative z-10"
                          aria-hidden="true"
                        />
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>

                {viewMode === 'rail' && (
                  <div className="flex items-center gap-1.5" role="group" aria-label="Scroll board panels">
                    <button
                      type="button"
                      onClick={() => scrollFallbackRailTo(activeSlide - 1)}
                      disabled={activeSlide === 0}
                      aria-label="Previous board slide"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-[#121215] text-[#F4F3EE] transition-[background-color,border-color,opacity,transform] duration-150 hover:border-white/[0.22] hover:bg-[#1C1C21] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <CaretLeft size={15} weight="bold" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollFallbackRailTo(activeSlide + 1)}
                      disabled={activeSlide === TOTAL_SLIDES - 1}
                      aria-label="Next board slide"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-[#121215] text-[#F4F3EE] transition-[background-color,border-color,opacity,transform] duration-150 hover:border-white/[0.22] hover:bg-[#1C1C21] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <CaretRight size={15} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </SectionReveal>

          {viewMode === 'rail' ? (
            <div className="mt-8">
              <div
                ref={railRef}
                onPointerDown={handleRailPointerDown}
                onPointerMove={handleRailPointerMove}
                onPointerUp={endRailDrag}
                onPointerCancel={endRailDrag}
                onPointerLeave={endRailDrag}
                tabIndex={0}
                aria-label="Horizontal 3x3 icon system board panels"
                className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pl-[max(1rem,calc((100vw-80rem)/2+1rem))] pr-6 sm:gap-5 sm:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] sm:pr-12"
              >
                <article
                  ref={(el) => {
                    slideRefs.current[0] = el;
                  }}
                  data-slide-idx={0}
                  className={`bento-card flex w-[84vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl p-3 sm:w-[420px] ${
                    activeSlide === 0 ? 'border-white/[0.22]' : 'border-white/[0.08]'
                  }`}
                >
                  <BoardSlideBody
                    slideIndex={0}
                    panel={null}
                    isActive={activeSlide === 0}
                    copiedHex={copiedHex}
                    onCopyHex={handleCopyHex}
                    onJumpToSlide={scrollFallbackRailTo}
                    onOpenGrid={() => handleModeSwitch('grid')}
                  />
                </article>
                {BOARD_PANELS.map((panel, idx) => (
                  <article
                    key={panel.number}
                    ref={(el) => {
                      slideRefs.current[idx + 1] = el;
                    }}
                    data-slide-idx={idx + 1}
                    className={`bento-card flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl p-3 sm:w-[380px] ${
                      activeSlide === idx + 1 ? 'border-white/[0.22]' : 'border-white/[0.08]'
                    }`}
                  >
                    <BoardSlideBody
                      slideIndex={idx + 1}
                      panel={panel}
                      isActive={activeSlide === idx + 1}
                      copiedHex={copiedHex}
                      onCopyHex={handleCopyHex}
                      onJumpToSlide={scrollFallbackRailTo}
                      onOpenGrid={() => handleModeSwitch('grid')}
                    />
                  </article>
                ))}
              </div>

              <div className="mx-auto mt-5 max-w-7xl px-4 sm:px-6 lg:px-8">
                <BoardTelemetryBar
                  activeSlide={activeSlide}
                  copiedHex={copiedHex}
                  prefersReduced={prefersReduced}
                  onJumpToSlide={scrollFallbackRailTo}
                  onCopyHex={handleCopyHex}
                />
              </div>
            </div>
          ) : (
            <motion.div
              key="board-grid-view"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.18, ease: 'easeOut' }}
              className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8"
            >
              <div
                className="bento-card relative rounded-3xl p-2 sm:p-2.5"
                onMouseLeave={() => setIsInspectingGrid(false)}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0B0B0D]">
                  <picture className="block h-full w-full">
                    <source
                      type="image/avif"
                      srcSet="/assets/boards/01-nori-board-3x3-960.avif 960w, /assets/boards/01-nori-board-3x3-1448.avif 1448w"
                      sizes="(max-width: 1280px) 100vw, 1216px"
                    />
                    <source
                      type="image/webp"
                      srcSet="/assets/boards/01-nori-board-3x3-960.webp 960w, /assets/boards/01-nori-board-3x3-1448.webp 1448w"
                      sizes="(max-width: 1280px) 100vw, 1216px"
                    />
                    <img
                      src="/assets/boards/01-nori-board-3x3-1448.webp"
                      alt="01-nori 3×3 Full Icon-System Board showing panels 01 through 09"
                      width={1448}
                      height={1086}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>

                  <div className="absolute inset-0" aria-label="Board panel hotspots">
                    {BOARD_PANELS.map((panel, index) => {
                      const isActive = index === gridPanelIdx;
                      return (
                        <button
                          key={panel.number}
                          type="button"
                          onClick={() => selectGridPanel(index)}
                          onMouseEnter={() => {
                            setGridPanelIdx(index);
                            setIsInspectingGrid(true);
                          }}
                          onFocus={() => selectGridPanel(index)}
                          aria-label={`Inspect panel ${panel.number}: ${panel.title}`}
                          aria-pressed={isActive && isInspectingGrid}
                          style={{
                            left: panel.box.left,
                            top: panel.box.top,
                            width: panel.box.width,
                            height: panel.box.height,
                          }}
                          className={`absolute cursor-pointer transition-[background-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF4F2B] ${
                            isInspectingGrid
                              ? isActive
                                ? 'z-10 bg-transparent shadow-[inset_0_0_0_2px_#FF4F2B]'
                                : 'bg-[#0B0B0D]/40 hover:bg-[#0B0B0D]/15'
                              : 'bg-transparent hover:shadow-[inset_0_0_0_1.5px_rgba(255,79,43,0.75)]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              <div
                id="board-panel-readout"
                role="tabpanel"
                aria-label={`Panel ${activeGridPanel.number}: ${activeGridPanel.title}`}
                className="bento-card mt-4 flex flex-col justify-between gap-5 rounded-2xl p-5 sm:p-6 lg:flex-row lg:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[12px] font-medium text-[#FF4F2B] tabular-nums">
                      {activeGridPanel.number}
                    </span>
                    <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#F4F3EE]">
                      {activeGridPanel.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 max-w-[60ch] text-[14.5px] leading-[1.55] text-[#8E8E93]">
                    {activeGridPanel.description}
                  </p>
                </div>

                <div className="shrink-0">
                  <p className="mb-2 font-mono text-[11px] text-[#82828A]">
                    Nori palette (click to copy)
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {NORI_SWATCHES.map((swatch) => {
                      const isCopied = copiedHex === swatch.hex;
                      return (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => handleCopyHex(swatch.hex)}
                          aria-label={`Copy ${swatch.name} color ${swatch.hex}`}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] transition-[border-color,background-color,transform] duration-150 active:scale-[0.98] ${
                            gridPanelIdx === 4
                              ? 'border-[#FF4F2B]/40 bg-[#1C1C21]'
                              : 'border-white/[0.08] bg-[#0B0B0D] hover:border-white/[0.16] hover:bg-[#1C1C21]'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-[4px] border border-white/[0.16]"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-[#F4F3EE]">{swatch.name}</span>
                          <span className="font-mono text-[11.5px] text-[#8E8E93] tabular-nums">
                            {isCopied ? (
                              <span className="inline-flex items-center gap-1 text-[#D9F99D]">
                                <Check size={11} weight="bold" aria-hidden="true" />
                                Copied
                              </span>
                            ) : (
                              swatch.hex
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Unboxed 3-Column Hairline Deliverable Strip directly beneath the board showcase */}
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
        <div
          className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-7 md:grid-cols-3"
          aria-label="Board deliverable formats"
        >
          {BOARD_MODES.map((mode) => {
            const isPreviewed = mode.id === '3x3';
            return (
              <div key={mode.id} className="flex flex-col">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11.5px] text-[#82828A] tabular-nums">
                    {mode.ratio} / {mode.panels}
                  </span>
                  {isPreviewed ? (
                    <span className="font-mono text-[11px] font-medium text-[#FF4F2B]">
                      Shown above
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-[15.5px] font-semibold tracking-[-0.02em] text-[#F4F3EE]">
                  {mode.label}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#8E8E93]">
                  {mode.summary}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-[11.5px] text-[#82828A]">
          Instant Hero-to-Board upgrade: request 2×2, 2×3, or 3×3 from any approved icon without restarting discovery.
        </p>
      </div>

      <span className="sr-only" aria-live="polite">
        {copiedHex ? `Copied color ${copiedHex}` : ''}
      </span>
    </section>
  );
}
