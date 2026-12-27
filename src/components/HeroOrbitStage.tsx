import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { HERO_MOBILE_ARC, HERO_ORBIT_ICONS, ICON_BY_SLUG } from '../data/icons';
import type { HeroOrbitItem, SquircleIcon } from '../data/icons';
import { Z_INDEX } from '../lib/z-index';
import { IconPicture } from './IconPicture';

const FLIP_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
  mass: 0.85,
};

const PARALLAX_SPRING = {
  stiffness: 220,
  damping: 32,
};

const ORBIT_IDLE_TIMINGS = [
  { duration: '5.4s', delay: '-0.7s', alt: false },
  { duration: '6.3s', delay: '-2.5s', alt: true },
  { duration: '5.9s', delay: '-4.1s', alt: false },
  { duration: '6.1s', delay: '-1.5s', alt: true },
  { duration: '5.6s', delay: '-3.4s', alt: false },
  { duration: '6.7s', delay: '-4.9s', alt: true },
] as const;

const ENTRANCE_SPRING = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 20,
  mass: 0.85,
};

interface FlipSurfaceProps {
  icon: SquircleIcon;
  isAmbient: boolean;
  pixelSize: number;
  sizesAttr: string;
  priority?: boolean;
  reduceMotion: boolean;
}

function FlipSurface({
  icon,
  isAmbient,
  pixelSize,
  sizesAttr,
  priority = false,
  reduceMotion,
}: FlipSurfaceProps) {
  const transition = reduceMotion ? { duration: 0.01 } : FLIP_SPRING;

  return (
    <span className="relative block h-full w-full" style={{ perspective: 700 }}>
      <AnimatePresence initial={false}>
        {isAmbient ? (
          <motion.span
            key="ambient"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.88, rotateY: -36 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, rotateY: 32 }}
            transition={transition}
            className="absolute inset-0 block overflow-hidden rounded-2xl border border-white/[0.14] bg-[#121215] shadow-[0_18px_36px_rgba(0,0,0,0.52)]"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <IconPicture
              slug={icon.slug}
              alt=""
              variant="ambient"
              size={pixelSize}
              sizesAttr={sizesAttr}
              className="h-full w-full object-cover"
            />
          </motion.span>
        ) : (
          <motion.span
            key="bare"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.88, rotateY: 36 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, rotateY: -32 }}
            transition={transition}
            className="absolute inset-0 block drop-shadow-[0_18px_28px_rgba(0,0,0,0.48)]"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <IconPicture
              slug={icon.slug}
              alt=""
              variant="bare"
              size={pixelSize}
              sizesAttr={sizesAttr}
              priority={priority}
              className="h-full w-full object-contain"
            />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export interface ActiveHeroBounce {
  slug: string;
  side: 'left' | 'right' | 'center';
  color: string;
}

interface OrbitIconTileProps {
  item: HeroOrbitItem;
  icon: SquircleIcon;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  finePointer: boolean;
  reduceMotion: boolean;
  onBounceEnter: (bounce: ActiveHeroBounce) => void;
  onBounceLeave: (slug: string) => void;
}

function OrbitIconTile({
  item,
  icon,
  index,
  pointerX,
  pointerY,
  finePointer,
  reduceMotion,
  onBounceEnter,
  onBounceLeave,
}: OrbitIconTileProps) {
  const [isAmbient, setIsAmbient] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const rawX = useTransform(pointerX, [-1, 1], [-item.parallaxX, item.parallaxX]);
  const rawY = useTransform(pointerY, [-1, 1], [-item.parallaxY, item.parallaxY]);
  const springX = useSpring(rawX, PARALLAX_SPRING);
  const springY = useSpring(rawY, PARALLAX_SPRING);
  const clampedX = useTransform(springX, (v) =>
    Math.max(-item.parallaxX, Math.min(item.parallaxX, v))
  );
  const clampedY = useTransform(springY, (v) =>
    Math.max(-item.parallaxY, Math.min(item.parallaxY, v))
  );

  const parallaxActive = finePointer && !reduceMotion;
  const showTooltip = isHovered || isFocused;
  const tooltipAbove = item.positionClass.includes('bottom-');
  const mobileSize = item.hideBelowXl ? 96 : item.slug === '09-lumen' || item.slug === '12-prism' ? 104 : 108;
  const sizesAttr = `(min-width: 1280px) ${item.pixelSize}px, ${mobileSize}px`;
  const transition = reduceMotion ? { duration: 0.01 } : FLIP_SPRING;
  const idle = ORBIT_IDLE_TIMINGS[index % ORBIT_IDLE_TIMINGS.length];
  const entranceDelay = 0.08 + index * 0.065;

  return (
    <motion.div
      className={`hero-orbit-shell pointer-events-none absolute ${item.positionClass} ${item.hideBelowXl ? 'hidden xl:block' : ''}`}
      style={{
        x: parallaxActive ? clampedX : 0,
        y: parallaxActive ? clampedY : 0,
      }}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.72, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0.01 } : { ...ENTRANCE_SPRING, delay: entranceDelay }}
        className="relative"
      >
        <motion.button
          type="button"
          onClick={() => {
            setIsAmbient((prev) => !prev);
            onBounceEnter({ slug: icon.slug, side: item.side, color: icon.edgeTint });
          }}
          onPointerEnter={() => {
            setIsHovered(true);
            onBounceEnter({ slug: icon.slug, side: item.side, color: icon.edgeTint });
          }}
          onPointerLeave={() => {
            setIsHovered(false);
            onBounceLeave(icon.slug);
          }}
          onFocus={() => {
            setIsFocused(true);
            onBounceEnter({ slug: icon.slug, side: item.side, color: icon.edgeTint });
          }}
          onBlur={() => {
            setIsFocused(false);
            onBounceLeave(icon.slug);
          }}
          aria-pressed={isAmbient}
          aria-label={`${icon.name}, ${icon.descriptor}. Showing ${isAmbient ? 'Ambient card' : 'Bare squircle'}. Click to flip to ${isAmbient ? 'Bare squircle' : 'Ambient card'}.`}
          animate={{ rotate: isAmbient ? 0 : item.rotate }}
          whileHover={reduceMotion ? undefined : { scale: 1.045 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          transition={transition}
          className={`pointer-events-auto relative block cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F3EE] ${item.sizeClass}`}
        >
          <span
            className={`block h-full w-full ${reduceMotion ? '' : idle.alt ? 'hero-idle-float-alt' : 'hero-idle-float'}`}
            style={
              reduceMotion
                ? undefined
                : {
                    animationDuration: idle.duration,
                    animationDelay: idle.delay,
                  }
            }
          >
            <FlipSurface
              icon={icon}
              isAmbient={isAmbient}
              pixelSize={item.pixelSize}
              sizesAttr={sizesAttr}
              priority={item.priority}
              reduceMotion={reduceMotion}
            />
          </span>
        </motion.button>

        <AnimatePresence>
          {showTooltip && (
            <motion.span
              role="tooltip"
              initial={reduceMotion ? false : { opacity: 0, y: tooltipAbove ? 4 : -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: tooltipAbove ? 4 : -4 }}
              transition={reduceMotion ? { duration: 0.01 } : { duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#16161A] px-2.5 py-1.5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.48)] ${
                tooltipAbove ? 'bottom-full mb-3' : 'top-full mt-3'
              }`}
            >
              <span className="block text-[12px] font-medium leading-tight text-[#F4F3EE]">
                {icon.name}
              </span>
              <span className="mt-0.5 block font-mono text-[10.5px] leading-tight text-[#8E8E93]">
                {isAmbient ? 'Click for Bare' : 'Click for Ambient'}
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export interface HeroOrbitStageProps {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  scrollDriftY: MotionValue<number>;
  finePointer: boolean;
  onActiveBounceChange?: (bounce: ActiveHeroBounce | null) => void;
}

export function HeroOrbitStage({
  pointerX,
  pointerY,
  scrollDriftY,
  finePointer,
  onActiveBounceChange,
}: HeroOrbitStageProps) {
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (!finePointer || reduceMotion) {
      pointerX.set(0);
      pointerY.set(0);
    }
  }, [finePointer, reduceMotion, pointerX, pointerY]);

  function handleBounceEnter(bounce: ActiveHeroBounce) {
    onActiveBounceChange?.(bounce);
  }

  function handleBounceLeave(_slug: string) {
    onActiveBounceChange?.(null);
  }

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 hidden lg:block"
      style={{
        y: reduceMotion ? 0 : scrollDriftY,
        zIndex: Z_INDEX.elevated,
      }}
    >
      <div className="relative mx-auto h-full max-w-[1400px]">
        {HERO_ORBIT_ICONS.map((item, index) => {
          const icon = ICON_BY_SLUG[item.slug];
          if (!icon) return null;
          return (
            <OrbitIconTile
              key={item.slug}
              item={item}
              icon={icon}
              index={index}
              pointerX={pointerX}
              pointerY={pointerY}
              finePointer={finePointer}
              reduceMotion={reduceMotion}
              onBounceEnter={handleBounceEnter}
              onBounceLeave={handleBounceLeave}
            />
          );
        })}
      </div>
    </motion.div>
  );
}

interface MobileArcTileProps {
  icon: SquircleIcon;
  index: number;
  sizeClass: string;
  pixelSize: number;
  sizesAttr: string;
  rotate: number;
  offsetClass: string;
  reduceMotion: boolean;
  onTapBounce?: (bounce: ActiveHeroBounce) => void;
}

function MobileArcTile({
  icon,
  index,
  sizeClass,
  pixelSize,
  sizesAttr,
  rotate,
  offsetClass,
  reduceMotion,
  onTapBounce,
}: MobileArcTileProps) {
  const [isAmbient, setIsAmbient] = useState(false);
  const transition = reduceMotion ? { duration: 0.01 } : FLIP_SPRING;
  const idle = ORBIT_IDLE_TIMINGS[index % ORBIT_IDLE_TIMINGS.length];

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.78, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0.01 } : { ...ENTRANCE_SPRING, delay: 0.06 + index * 0.07 }}
      className={offsetClass}
    >
      <motion.button
        type="button"
        onClick={() => {
          setIsAmbient((prev) => !prev);
          onTapBounce?.({ slug: icon.slug, side: 'center', color: icon.edgeTint });
        }}
        aria-pressed={isAmbient}
        aria-label={`${icon.name}, ${icon.descriptor}. Showing ${isAmbient ? 'Ambient card' : 'Bare squircle'}. Tap to flip to ${isAmbient ? 'Bare squircle' : 'Ambient card'}.`}
        animate={{ rotate: isAmbient ? 0 : rotate }}
        whileTap={reduceMotion ? undefined : { scale: 0.95 }}
        transition={transition}
        className={`relative block shrink-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F3EE] ${sizeClass}`}
      >
        <span
          className={`block h-full w-full ${reduceMotion ? '' : idle.alt ? 'hero-idle-float-alt' : 'hero-idle-float'}`}
          style={
            reduceMotion
              ? undefined
              : {
                  animationDuration: idle.duration,
                  animationDelay: idle.delay,
                }
          }
        >
          <FlipSurface
            icon={icon}
            isAmbient={isAmbient}
            pixelSize={pixelSize}
            sizesAttr={sizesAttr}
            priority
            reduceMotion={reduceMotion}
          />
        </span>
      </motion.button>
    </motion.div>
  );
}

export function HeroMobileArc({
  onActiveBounceChange,
}: {
  onActiveBounceChange?: (bounce: ActiveHeroBounce | null) => void;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const [leftSlug, centerSlug, rightSlug] = HERO_MOBILE_ARC;
  const leftIcon = ICON_BY_SLUG[leftSlug];
  const centerIcon = ICON_BY_SLUG[centerSlug];
  const rightIcon = ICON_BY_SLUG[rightSlug];

  if (!leftIcon || !centerIcon || !rightIcon) return null;

  return (
    <div className="mb-6 flex items-end justify-center gap-3.5 sm:mb-7 sm:gap-5 lg:hidden">
      <MobileArcTile
        icon={leftIcon}
        index={0}
        sizeClass="h-[72px] w-[72px] sm:h-[82px] sm:w-[82px]"
        pixelSize={82}
        sizesAttr="(min-width: 640px) 82px, 72px"
        rotate={-8}
        offsetClass="translate-y-1.5"
        reduceMotion={reduceMotion}
        onTapBounce={(b) => onActiveBounceChange?.(b)}
      />
      <MobileArcTile
        icon={centerIcon}
        index={1}
        sizeClass="h-[86px] w-[86px] sm:h-[96px] sm:w-[96px]"
        pixelSize={96}
        sizesAttr="(min-width: 640px) 96px, 86px"
        rotate={0}
        offsetClass="z-10"
        reduceMotion={reduceMotion}
        onTapBounce={(b) => onActiveBounceChange?.(b)}
      />
      <MobileArcTile
        icon={rightIcon}
        index={2}
        sizeClass="h-[72px] w-[72px] sm:h-[82px] sm:w-[82px]"
        pixelSize={82}
        sizesAttr="(min-width: 640px) 82px, 72px"
        rotate={8}
        offsetClass="translate-y-1.5"
        reduceMotion={reduceMotion}
        onTapBounce={(b) => onActiveBounceChange?.(b)}
      />
    </div>
  );
}
