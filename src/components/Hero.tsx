import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Check, Copy, Pause, Play } from '@phosphor-icons/react';
import { ICON_BY_SLUG, type SquircleIcon } from '../data/icons';
import { INSTALL_COMMAND } from '../lib/site';
import { copyTextSafely } from './CopyCommandBar';
import { IconPicture } from './IconPicture';

// Interleave all 20 real icons across Playful Mascot, Soft Optical, and Tech Geometric
const TUNNEL_ORDER = [
  '01-nori',
  '09-lumen',
  '15-pulse',
  '04-bloop',
  '12-prism',
  '18-warp',
  '03-zest',
  '10-vela',
  '19-trace',
  '02-milo',
  '13-drift',
  '16-lockdiff',
  '05-crumb',
  '14-echo',
  '17-nodegrid',
  '07-kibo',
  '11-chime',
  '20-vaulta',
  '06-pip',
  '08-soot',
] as const;

const TUNNEL_ICONS: SquircleIcon[] = TUNNEL_ORDER.map((slug) => ICON_BY_SLUG[slug]).filter(Boolean);

interface TunnelMetrics {
  perspective: number;
  radius: number;
  zOffset: number;
  cardSize: number;
}

function getTunnelMetrics(width: number): TunnelMetrics {
  if (width < 520) {
    return { perspective: 270, radius: 520, zOffset: 0, cardSize: 150 };
  }
  if (width < 960) {
    const scale = width / 960;
    return {
      perspective: Math.round(270 * scale),
      radius: Math.round(520 * scale),
      zOffset: Math.round(-250 * scale),
      cardSize: Math.round(152 * scale),
    };
  }
  const clamped = Math.min(width, 1760);
  const scale = clamped / 1440;
  return {
    perspective: Math.round(380 * scale),
    radius: Math.round(720 * scale),
    zOffset: Math.round(-340 * scale),
    cardSize: Math.round(210 * scale),
  };
}

export function Hero() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const inViewRef = useRef(true);
  const pausedRef = useRef(false);
  const metricsRef = useRef<TunnelMetrics>(getTunnelMetrics(1440));
  const timerRef = useRef<number | null>(null);

  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [metrics, setMetrics] = useState<TunnelMetrics>(() =>
    getTunnelMetrics(typeof window !== 'undefined' ? window.innerWidth : 1440)
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function renderRing() {
    const count = TUNNEL_ICONS.length;
    const step = (Math.PI * 2) / count;
    const { radius, zOffset } = metricsRef.current;
    const current = angleRef.current;

    for (let i = 0; i < count; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const a = (((i * step + current) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      const visible = Math.abs(a) < 2.45;
      if (!visible) {
        el.style.visibility = 'hidden';
        continue;
      }
      el.style.visibility = 'visible';
      const x = Math.sin(a) * radius;
      const z = zOffset - Math.cos(a) * radius;
      const deg = -(a * 180) / Math.PI;
      el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${deg.toFixed(2)}deg)`;
    }
  }

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (mq.matches) {
        pausedRef.current = true;
        setIsPaused(true);
      }
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);

    const stage = stageRef.current;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width || window.innerWidth;
      const next = getTunnelMetrics(w);
      metricsRef.current = next;
      setMetrics(next);
      renderRing();
    });
    if (stage) ro.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    if (stage) io.observe(stage);

    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!draggingRef.current) {
        const shouldDrift =
          !pausedRef.current &&
          !hoverRef.current &&
          !focusRef.current &&
          inViewRef.current;
        if (shouldDrift) {
          angleRef.current += 0.12 * dt;
        }
        if (Math.abs(velocityRef.current) > 0.00005) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.92;
        } else {
          velocityRef.current = 0;
        }
      }
      renderRing();
      raf = requestAnimationFrame(tick);
    };

    renderRing();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener('change', syncMotion);
    };
  }, []);

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const delta = dx * 0.0019;
    angleRef.current += delta;
    velocityRef.current = delta;
    renderRing();
  }

  function endDrag() {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
  }

  function handleStageKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = (Math.PI * 2) / TUNNEL_ICONS.length;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      angleRef.current -= step;
      renderRing();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      angleRef.current += step;
      renderRing();
    }
  }

  function togglePause() {
    setIsPaused((prev) => {
      const next = !prev;
      pausedRef.current = next;
      return next;
    });
  }

  async function handleCopyInstall() {
    const ok = await copyTextSafely(INSTALL_COMMAND);
    setCopyStatus(ok ? 'copied' : 'error');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyStatus('idle'), 1800);
  }

  const copyLabel =
    copyStatus === 'copied'
      ? 'Copied'
      : copyStatus === 'error'
        ? 'Select text'
        : 'Copy install';

  return (
    <section aria-label="Introduction" className="yohaku-hero">
      <div className="container yohaku-hero__top">
        <h1>Studio app icons from one skill.</h1>
        <p className="lead yohaku-hero__lead">
          Reads your repo, locks one direction, and builds 3×3 system boards.
        </p>

        <div className="yohaku-hero__bar">
          <div className="cmd-strip yohaku-hero__cmd">
            <code className="cmd-strip__code">
              <span className="cmd-strip__prompt" aria-hidden="true">
                $
              </span>
              {INSTALL_COMMAND}
            </code>
          </div>

          <div className="yohaku-hero__actions">
            <button
              type="button"
              onClick={handleCopyInstall}
              className="btn btn--primary whitespace-nowrap"
              aria-label={copyStatus === 'copied' ? 'Install command copied' : 'Copy install command'}
            >
              {copyStatus === 'copied' ? (
                <Check size={16} weight="bold" aria-hidden="true" />
              ) : (
                <Copy size={16} weight="regular" aria-hidden="true" />
              )}
              <span>{copyLabel}</span>
            </button>

            <a href="#icons" className="text-link">
              Browse 20 icons
            </a>
          </div>

          <span className="visually-hidden" aria-live="polite">
            {copyStatus === 'copied'
              ? 'Install command copied to clipboard.'
              : copyStatus === 'error'
                ? 'Clipboard unavailable. Select and copy the command manually.'
                : ''}
          </span>
        </div>
      </div>

      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Interactive 3D tunnel of twenty Soft Tactile Studio app icons. Drag or press left and right arrow keys to rotate."
        data-kind="product"
        className={isDragging ? 'tunnel-stage tunnel-stage--dragging' : 'tunnel-stage'}
        style={{ perspective: `${metrics.perspective}px` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => {
          hoverRef.current = true;
        }}
        onPointerLeave={() => {
          hoverRef.current = false;
          endDrag();
        }}
        onFocus={() => {
          focusRef.current = true;
        }}
        onBlur={() => {
          focusRef.current = false;
        }}
        onKeyDown={handleStageKeyDown}
      >
        <div className="tunnel-ring">
          {TUNNEL_ICONS.map((icon, index) => (
            <div
              key={icon.slug}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="tunnel-card"
              style={{
                width: metrics.cardSize,
                height: metrics.cardSize,
                marginLeft: -metrics.cardSize / 2,
                marginTop: -metrics.cardSize / 2,
              }}
            >
              <IconPicture
                slug={icon.slug}
                alt={`${icon.name}, ${icon.descriptor}`}
                variant="ambient"
                size={256}
                sizesAttr="(max-width: 640px) 160px, 280px"
                priority={index <= 7 || index >= 13}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="container tunnel-foot">
        <span className="tunnel-foot__meta">Drag to explore</span>
        <div className="tunnel-foot__right">
          <span className="tunnel-foot__meta">20 icons</span>
          <button
            type="button"
            onClick={togglePause}
            className="dose-key dose-key--compact whitespace-nowrap"
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Play tunnel drift' : 'Pause tunnel drift'}
          >
            {isPaused ? (
              <Play size={14} weight="bold" aria-hidden="true" />
            ) : (
              <Pause size={14} weight="bold" aria-hidden="true" />
            )}
            <span>{isPaused ? 'Play' : 'Pause'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
