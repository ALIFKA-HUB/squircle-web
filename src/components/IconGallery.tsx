import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { X } from '@phosphor-icons/react';
import {
  ICONS,
  SPECTRUM_FILTERS,
  type IconSpectrum,
  type SquircleIcon,
} from '../data/icons';
import { Z_INDEX } from '../lib/z-index';
import { IconPicture } from './IconPicture';
import { SectionReveal } from './SectionReveal';

type DisplayMode = 'ambient' | 'bare' | 'dock';
type ScaleValue = 32 | 60 | 180;

const SCALE_STEPS: ScaleValue[] = [32, 60, 180];

interface DockIconProps {
  icon: SquircleIcon;
  mouseX: MotionValue<number>;
  baseSize: number;
  enableMagnify: boolean;
  onSelect: (icon: SquircleIcon, trigger: HTMLButtonElement) => void;
}

function DockIconButton({
  icon,
  mouseX,
  baseSize,
  enableMagnify,
  onSelect,
}: DockIconProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (val) => {
    if (!enableMagnify || val === Infinity || !ref.current) return 180;
    const rect = ref.current.getBoundingClientRect();
    return Math.abs(val - (rect.left + rect.width / 2));
  });

  const scaleRaw = useTransform(distance, [0, 72, 150], [1.32, 1.14, 1]);
  const scale = useSpring(scaleRaw, { stiffness: 360, damping: 26, mass: 0.4 });
  const yOffset = useTransform(scale, [1, 1.32], [0, -Math.round(baseSize * 0.14)]);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={(e) => onSelect(icon, e.currentTarget)}
      aria-label={`Inspect ${icon.name}, ${icon.descriptor}`}
      style={{
        width: baseSize,
        height: baseSize,
        transformOrigin: 'bottom center',
        ...(enableMagnify ? { scale, y: yOffset } : {}),
      }}
      whileTap={{ scale: 0.94 }}
      className="group relative flex shrink-0 cursor-pointer items-center justify-center rounded-[23%] hover:z-20 focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F3EE]"
    >
      <IconPicture
        slug={icon.slug}
        alt={`${icon.name}, ${icon.descriptor}`}
        variant="bare"
        size={baseSize}
        sizesAttr={`${baseSize}px`}
        className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.48)]"
      />
      {enableMagnify && (
        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/[0.12] bg-[#16161A] px-2 py-0.5 text-[11px] font-medium text-[#F4F3EE] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
          {icon.name}
        </span>
      )}
    </motion.button>
  );
}

interface DockRowProps {
  icons: SquircleIcon[];
  scale: ScaleValue;
  enableMagnify: boolean;
  onSelect: (icon: SquircleIcon, trigger: HTMLButtonElement) => void;
}

function DockTray({ icons, scale, enableMagnify, onSelect }: DockRowProps) {
  const mouseX = useMotionValue(Infinity);
  const dockSize = scale === 32 ? 32 : scale === 60 ? 52 : 68;
  const trayRadiusClass = dockSize === 32 ? 'rounded-full' : 'rounded-[28px]';

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    if (!enableMagnify) return;
    mouseX.set(e.clientX);
  }

  function handleLeave() {
    mouseX.set(Infinity);
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`dock-surface no-scrollbar relative flex max-w-full items-end gap-2.5 overflow-x-auto px-4 py-3 hover:z-10 sm:gap-3.5 sm:px-5 sm:py-3.5 ${trayRadiusClass} ${
        enableMagnify ? 'lg:overflow-visible' : ''
      }`}
    >
      {icons.map((icon) => (
        <DockIconButton
          key={icon.slug}
          icon={icon}
          mouseX={mouseX}
          baseSize={dockSize}
          enableMagnify={enableMagnify}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export function IconGallery() {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<'all' | IconSpectrum>('all');
  const [mode, setMode] = useState<DisplayMode>('ambient');
  const [scale, setScale] = useState<ScaleValue>(180);
  const [autoBareNote, setAutoBareNote] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState<SquircleIcon | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!selectedIcon) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIcon(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIcon]);

  const filteredIcons =
    filter === 'all' ? ICONS : ICONS.filter((icon) => icon.spectrum === filter);

  const scaleIndex = SCALE_STEPS.indexOf(scale);

  function applyScale(nextScale: ScaleValue) {
    setScale(nextScale);
    if (nextScale !== 180 && mode === 'ambient') {
      setMode('bare');
      setAutoBareNote(true);
    } else if (nextScale === 180) {
      setAutoBareNote(false);
    }
  }

  function handleModeChange(nextMode: DisplayMode) {
    setMode(nextMode);
    setAutoBareNote(false);
    if (nextMode === 'ambient' && scale !== 180) {
      setScale(180);
    }
  }

  function openModal(icon: SquircleIcon, trigger?: HTMLButtonElement | null) {
    if (trigger) lastTriggerRef.current = trigger;
    setSelectedIcon(icon);
  }

  function closeModal() {
    setSelectedIcon(null);
    lastTriggerRef.current?.focus();
  }

  // Split filtered icons into balanced dock trays (max 10 per tray)
  const dockRows: SquircleIcon[][] =
    filteredIcons.length > 10
      ? [filteredIcons.slice(0, 10), filteredIcons.slice(10)]
      : [filteredIcons];

  const enableDockMagnify = finePointer && !prefersReduced;

  return (
    <section
      id="icons"
      aria-labelledby="icons-heading"
      className="section-gallery-rig studio-seam relative scroll-mt-14 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <SectionReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow 1 of 2 page-wide */}
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#82828A]">
          20 ICON WORLDS
        </p>
        <h2
          id="icons-heading"
          className="mt-3 text-[clamp(1.875rem,3.2vw,2.5rem)] font-semibold leading-[1.10] tracking-[-0.03em]"
        >
          <span className="text-[#8E8E93]">Twenty icons </span>
          <span className="text-[#F4F3EE]">across three spectrums</span>
        </h2>
        <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.55] text-[#8E8E93] sm:text-[17px]">
          Filter by visual spectrum, test legibility down to 32px, and preview how each icon lands in iOS.
        </p>

        {/* Unified Sculptural Workbench Toolbar */}
        <div className="mt-9 flex flex-col gap-3.5 rounded-2xl border border-white/[0.08] bg-[#121215] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:p-2.5">
          {/* Spectrum Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter icons by spectrum"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto"
          >
            {SPECTRUM_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 active:scale-[0.98] ${
                    isActive ? 'text-[#0B0B0D]' : 'text-[#8E8E93] hover:text-[#F4F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-spectrum-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#F4F3EE]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[#0B0B0D]/65' : 'text-[#82828A]'
                      }`}
                    >
                      {item.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:flex-nowrap lg:gap-4">
            {/* 3 Steady Display Modes */}
            <div
              role="tablist"
              aria-label="Choose icon display mode"
              className="no-scrollbar inline-flex w-fit items-center gap-1 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0B0B0D] p-1"
            >
              {(
                [
                  { id: 'ambient', label: 'Ambient Card' },
                  { id: 'bare', label: 'Bare Squircle' },
                  { id: 'dock', label: 'iOS Dock' },
                ] as const
              ).map((item) => {
                const isActive = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleModeChange(item.id)}
                    className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-[12.5px] font-medium transition-colors duration-150 active:scale-[0.98] ${
                      isActive ? 'text-[#F4F3EE]' : 'text-[#8E8E93] hover:text-[#F4F3EE]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-mode-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0.01 }
                            : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-lg bg-[#222228]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Scale Slider (32px / 60px / 180px) */}
            <div className="flex items-center gap-3 px-1">
              <div className="flex items-center gap-1" role="group" aria-label="Preset icon scales">
                {SCALE_STEPS.map((step) => (
                  <button
                    key={step}
                    type="button"
                    aria-pressed={scale === step}
                    onClick={() => applyScale(step)}
                    className={`cursor-pointer rounded-md px-1.5 py-0.5 font-mono text-[11.5px] tabular-nums transition-colors duration-150 active:scale-[0.97] ${
                      scale === step
                        ? 'bg-[#222228] text-[#F4F3EE]'
                        : 'text-[#82828A] hover:text-[#F4F3EE]'
                    }`}
                  >
                    {step}px
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={scaleIndex}
                onChange={(e) => applyScale(SCALE_STEPS[Number(e.target.value)])}
                aria-label="Preview icon scale"
                aria-valuetext={`${scale} pixels`}
                className="squircle-slider w-20 sm:w-24"
              />
            </div>
          </div>
        </div>

        {/* Always-mounted polite live region for auto-switch notification */}
        <p
          aria-live="polite"
          className={
            autoBareNote && mode === 'bare'
              ? 'mt-3 font-mono text-[12px] text-[#82828A]'
              : 'sr-only'
          }
        >
          {autoBareNote && mode === 'bare'
            ? `Showing bare squircle at ${scale}px so the preview matches real small-icon proportions.`
            : ''}
        </p>

        {/* Gallery Viewport */}
        {mode === 'dock' ? (
          <motion.div
            key={`dock-${filter}`}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              prefersReduced ? { duration: 0.01 } : { duration: 0.16, ease: 'easeOut' }
            }
            className="bento-card mt-8 rounded-3xl px-4 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-16"
          >
            <div
              className={`flex flex-col items-center ${
                enableDockMagnify ? 'gap-14 sm:gap-16' : 'gap-6'
              }`}
            >
              {dockRows.map((row, idx) => (
                <DockTray
                  key={`dock-row-${idx}-${filter}`}
                  icons={row}
                  scale={scale}
                  enableMagnify={enableDockMagnify}
                  onSelect={(icon, trigger) => openModal(icon, trigger)}
                />
              ))}
            </div>
            <p className="mt-10 text-center text-[12.5px] text-[#82828A]">
              {enableDockMagnify
                ? 'Hover across a dock tray to magnify neighboring icons. Click any icon for multiscale detail.'
                : 'Swipe horizontally if needed and tap any icon to inspect its 180px, 60px, and 32px preview.'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={`${mode}-${filter}`}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              prefersReduced ? { duration: 0.01 } : { duration: 0.16, ease: 'easeOut' }
            }
            className={`mt-8 grid gap-4 sm:gap-5 ${
              mode === 'bare' && scale !== 180
                ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5'
                : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
            }`}
          >
            {filteredIcons.map((icon) => {
              const isBare = mode === 'bare';
              const iconPx = isBare ? scale : 180;
              return (
                <button
                  key={icon.slug}
                  type="button"
                  onClick={(e) => openModal(icon, e.currentTarget)}
                  className="group flex cursor-pointer flex-col items-start text-left transition-transform duration-150 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F3EE] motion-reduce:transition-none"
                >
                  <div
                    className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl transition-[border-color,background-color] duration-150 motion-reduce:transition-none ${
                      isBare
                        ? 'border border-white/[0.07] bg-[#121215] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-white/[0.20] group-hover:border-white/[0.20] group-hover:bg-[#16161A]'
                        : 'aspect-square border border-white/[0.08] bg-[#121215] hover:border-white/[0.22] group-hover:border-white/[0.22]'
                    }`}
                    style={
                      isBare
                        ? {
                            minHeight: scale === 180 ? 212 : scale === 60 ? 120 : 96,
                            padding: scale === 180 ? 16 : 20,
                          }
                        : undefined
                    }
                  >
                    {isBare ? (
                      <div
                        className="shrink-0 transition-[width,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                        style={{
                          width: iconPx,
                          maxWidth: '100%',
                          aspectRatio: '1 / 1',
                        }}
                      >
                        <IconPicture
                          slug={icon.slug}
                          alt={`${icon.name}, ${icon.descriptor}`}
                          variant="bare"
                          size={iconPx}
                          sizesAttr={`${iconPx}px`}
                          className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                        />
                      </div>
                    ) : (
                      <IconPicture
                        slug={icon.slug}
                        alt={`${icon.name}, ${icon.descriptor}`}
                        variant="ambient"
                        size={256}
                        sizesAttr="(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 236px"
                        className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    )}
                  </div>
                  <div className="mt-2.5 flex w-full items-baseline justify-between gap-2 px-0.5">
                    <span className="truncate text-[13.5px] font-medium text-[#F4F3EE]">
                      {icon.name}
                    </span>
                    <span className="shrink-0 text-[12px] text-[#82828A]">
                      {icon.descriptor}
                    </span>
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </SectionReveal>

      {/* Sculptural Inspection Modal */}
      <AnimatePresence>
        {selectedIcon && (
          <motion.div
            key="icon-modal-backdrop"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.18, ease: 'easeOut' }}
            className="fixed inset-0 flex items-center justify-center bg-[#0B0B0D]/82 p-4"
            style={{ zIndex: Z_INDEX.modal }}
            onClick={closeModal}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="icon-modal-title"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 6 }
              }
              transition={
                prefersReduced
                  ? { duration: 0.01 }
                  : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
              }
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[720px] rounded-3xl border border-white/[0.12] bg-[#121215] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_32px_80px_rgba(0,0,0,0.65)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="icon-modal-title"
                    className="text-[22px] font-semibold tracking-[-0.025em] text-[#F4F3EE]"
                  >
                    {selectedIcon.name}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-[13.5px] text-[#8E8E93]">
                    <span>{selectedIcon.descriptor}</span>
                    <span className="text-white/20" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-[11.5px] text-[#82828A]">
                      {selectedIcon.spectrumLabel}
                    </span>
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close icon preview"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#16161A] text-[#F4F3EE] transition-colors duration-150 hover:border-white/[0.18] hover:bg-[#1C1C21] active:scale-[0.96]"
                >
                  <X size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-[1fr_1.08fr]">
                <div>
                  <div className="aspect-square overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D]">
                    <IconPicture
                      slug={selectedIcon.slug}
                      alt={`${selectedIcon.name} Ambient Hero Card`}
                      variant="ambient"
                      size={512}
                      sizesAttr="(max-width: 639px) 90vw, 310px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 font-mono text-[11.5px] text-[#82828A]">
                    Ambient Hero Card (1:1)
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11.5px] text-[#82828A]">
                    <span>Bare squircle</span>
                    <span>Soft Tactile Studio</span>
                  </div>

                  <div className="flex items-end justify-around gap-3 py-4">
                    <div className="flex flex-col items-center gap-2.5">
                      <div className="h-[116px] w-[116px] sm:h-[132px] sm:w-[132px]">
                        <IconPicture
                          slug={selectedIcon.slug}
                          alt={`${selectedIcon.name} at 180px scale preview`}
                          variant="bare"
                          size={132}
                          sizesAttr="132px"
                          className="h-full w-full object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.5)]"
                        />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#82828A]">
                        180px
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-2.5">
                      <div className="h-[60px] w-[60px]">
                        <IconPicture
                          slug={selectedIcon.slug}
                          alt={`${selectedIcon.name} at 60px`}
                          variant="bare"
                          size={60}
                          sizesAttr="60px"
                          className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]"
                        />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#82828A]">
                        60px
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-2.5">
                      <div className="h-[32px] w-[32px]">
                        <IconPicture
                          slug={selectedIcon.slug}
                          alt={`${selectedIcon.name} at 32px`}
                          variant="bare"
                          size={32}
                          sizesAttr="32px"
                          className="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
                        />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#82828A]">
                        32px
                      </span>
                    </div>
                  </div>

                  <p className="text-[12.5px] leading-[1.52] text-[#8E8E93]">
                    Large icon scaled down to fit side by side. Bare superellipse crop checked across 180px, 60px, and 32px so silhouette clarity survives small sizes.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
