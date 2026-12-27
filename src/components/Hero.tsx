import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import { GITHUB_REPO_URL } from '../lib/site';
import { Z_INDEX } from '../lib/z-index';
import { CopyCommandBar } from './CopyCommandBar';
import { HeroMobileArc, HeroOrbitStage, type ActiveHeroBounce } from './HeroOrbitStage';

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const zeroMotion = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [finePointer, setFinePointer] = useState(false);
  const [activeBounce, setActiveBounce] = useState<ActiveHeroBounce | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const rawScrollDriftY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const scrollDriftY = shouldReduceMotion ? zeroMotion : rawScrollDriftY;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncPointerMode = () => {
      setFinePointer(mediaQuery.matches);
      if (!mediaQuery.matches) {
        pointerX.set(0);
        pointerY.set(0);
      }
    };
    syncPointerMode();
    mediaQuery.addEventListener('change', syncPointerMode);
    return () => mediaQuery.removeEventListener('change', syncPointerMode);
  }, [pointerX, pointerY]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!finePointer || shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
    pointerX.set(nx);
    pointerY.set(ny);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const bounceOrigin =
    activeBounce?.side === 'left'
      ? '22% 48%'
      : activeBounce?.side === 'right'
        ? '78% 48%'
        : '50% 24%';

  return (
    <section
      ref={heroRef}
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hero-studio-light relative flex flex-col justify-center overflow-hidden bg-[#0B0B0D] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:min-h-[560px] lg:pt-20 lg:pb-24 xl:min-h-[620px]"
    >
      {/* Hero-only artwork-synced ambient mesh aurora layer (palette from the 6 orbiting icons) */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={shouldReduceMotion ? { duration: 0.01 } : { duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: Z_INDEX.base }}
      >
        {/* Nori matcha (top-left) */}
        <div className="hero-aurora-orb hero-aurora-a absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full sm:h-[520px] sm:w-[520px]" />
        {/* Bloop + Lumen aqua-sky (bottom-left) */}
        <div className="hero-aurora-orb hero-aurora-b absolute -bottom-32 -left-16 h-[400px] w-[440px] rounded-full sm:h-[480px] sm:w-[540px]" />
        {/* Pulse cyan-teal (top-right) */}
        <div className="hero-aurora-orb hero-aurora-c absolute -right-24 -top-20 h-[420px] w-[420px] rounded-full sm:h-[520px] sm:w-[520px]" />
        {/* Prism + Warp rose-cobalt (bottom-right) */}
        <div className="hero-aurora-orb hero-aurora-d absolute -bottom-32 -right-16 h-[400px] w-[440px] rounded-full sm:h-[480px] sm:w-[540px]" />

        {/* Discrete hover / click-flip color bounce illuminating the studio wall behind that side */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out"
          style={{
            opacity: activeBounce ? 1 : 0,
            background: activeBounce
              ? `radial-gradient(ellipse 46% 58% at ${bounceOrigin}, ${hexToRgba(activeBounce.color, 0.24)} 0%, ${hexToRgba(activeBounce.color, 0.08)} 42%, transparent 72%)`
              : undefined,
          }}
        />

        {/* Subtle dark scrim protecting WCAG AA/AAA contrast in the center corridor */}
        <div className="hero-center-scrim absolute inset-0" />
      </motion.div>

      {/* Architectural perspective studio floor with animated light-beam grid */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={shouldReduceMotion ? { duration: 0.01 } : { duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] overflow-hidden"
        style={{ zIndex: Z_INDEX.base }}
      >
        <div className="relative mx-auto h-px w-full max-w-5xl overflow-hidden bg-gradient-to-r from-transparent via-[#F4F3EE]/[0.16] to-transparent">
          <span className="hero-horizon-runner absolute inset-y-0 left-0 w-44" />
        </div>
        <div className="hero-grid-plane relative h-full w-full">
          <div className="hero-grid-lines absolute inset-0" />
          <span className="hero-grid-beam hero-grid-beam-signal" style={{ left: 'calc(50% - 208px)' }} />
          <span className="hero-grid-beam hero-grid-beam-bone" style={{ left: '50%' }} />
          <span className="hero-grid-beam hero-grid-beam-bone-alt" style={{ left: 'calc(50% + 208px)' }} />
          <span className="hero-grid-scan" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/28 to-transparent" />
      </motion.div>

      {/* Desktop perimeter orbiting squircles (protected center corridor) */}
      <HeroOrbitStage
        pointerX={pointerX}
        pointerY={pointerY}
        scrollDriftY={scrollDriftY}
        finePointer={finePointer}
        onActiveBounceChange={setActiveBounce}
      />

      {/* Protected center corridor: max 4 text/action elements with crisp staggered opening choreography */}
      <div
        className="relative mx-auto w-full max-w-[620px] px-4 text-center sm:px-6"
        style={{ zIndex: Z_INDEX.elevated }}
      >
        <HeroMobileArc onActiveBounceChange={setActiveBounce} />

        <h1 className="text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.038em] sm:text-[clamp(2.75rem,4.8vw,4rem)]">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0.01 } : { duration: 0.52, delay: 0.04, ease: [0.16, 1, 0.3, 1] }
            }
            className="block text-[#8E8E93]"
          >
            One agent skill.
          </motion.span>
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion ? { duration: 0.01 } : { duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }
            }
            className="block text-[#F4F3EE]"
          >
            Studio app icons.
          </motion.span>
        </h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion ? { duration: 0.01 } : { duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }
          }
          className="mx-auto mt-5 max-w-[46ch] text-[15.5px] leading-[1.55] tracking-[-0.005em] text-[#8E8E93] sm:mt-6 sm:text-[17px]"
        >
          Read your repo, lock an original direction, and upgrade approved heroes into 3×3 system
          boards.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 260, damping: 24, delay: 0.28 }
          }
          className="relative mx-auto mt-8 w-full max-w-[520px] overflow-hidden rounded-2xl text-left sm:mt-9"
        >
          <CopyCommandBar variant="glass" />
          <div
            aria-hidden="true"
            className="glass-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3"
          />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion ? { duration: 0.01 } : { duration: 0.45, delay: 0.36, ease: [0.16, 1, 0.3, 1] }
          }
          className="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-6 sm:flex-row"
        >
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F4F3EE] px-5 text-[13.5px] font-medium tracking-[-0.01em] text-[#0B0B0D] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] sm:w-auto"
          >
            <span>View on GitHub</span>
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </a>

          <a
            href="#icons"
            className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#16161A] px-5 text-[13.5px] font-medium tracking-[-0.01em] text-[#F4F3EE] transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.22] hover:bg-[#1C1C21] active:scale-[0.98] sm:w-auto"
          >
            <span>Browse 20 icons</span>
            <ArrowDown size={15} weight="regular" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
