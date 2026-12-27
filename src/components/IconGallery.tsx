import { useEffect, useRef, useState } from 'react';
import { X } from '@phosphor-icons/react';
import {
  ICONS,
  SPECTRUM_FILTERS,
  type IconSpectrum,
  type SquircleIcon,
} from '../data/icons';
import { IconPicture } from './IconPicture';

type DisplayMode = 'ambient' | 'bare';
type ScaleValue = 32 | 60 | 180;

const SCALE_STEPS: ScaleValue[] = [32, 60, 180];

// Curated 8-icon multi-spectrum view (3 Mascot, 3 Optical, 2 Tech) so all three spectrums appear immediately
const CURATED_SLUGS = new Set([
  '01-nori',
  '04-bloop',
  '07-kibo',
  '09-lumen',
  '10-vela',
  '12-prism',
  '15-pulse',
  '18-warp',
]);

const MODAL_SCALES = [
  { label: '180px', size: 180, boxClass: 'h-[140px] w-[140px] sm:h-[180px] sm:w-[180px]' },
  { label: '60px', size: 60, boxClass: 'h-[60px] w-[60px]' },
  { label: '32px', size: 32, boxClass: 'h-8 w-8' },
] as const;

export function IconGallery() {
  const [filter, setFilter] = useState<'all' | IconSpectrum>('all');
  const [mode, setMode] = useState<DisplayMode>('ambient');
  const [scale, setScale] = useState<ScaleValue>(180);
  const [showAll, setShowAll] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState<SquircleIcon | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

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

  const visibleIcons =
    filter !== 'all'
      ? ICONS.filter((icon) => icon.spectrum === filter)
      : showAll
        ? ICONS
        : ICONS.filter((icon) => CURATED_SLUGS.has(icon.slug));

  const gridClass =
    visibleIcons.length === 6
      ? 'icon-grid icon-grid--three'
      : visibleIcons.length === 20
        ? 'icon-grid icon-grid--five'
        : 'icon-grid';

  const scaleIndex = SCALE_STEPS.indexOf(scale);

  function handleScaleChange(nextScale: ScaleValue) {
    setScale(nextScale);
    if (mode !== 'bare') setMode('bare');
  }

  function handleModeSelect(nextMode: DisplayMode) {
    setMode(nextMode);
    if (nextMode === 'ambient') setScale(180);
  }

  function openModal(icon: SquircleIcon, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setSelectedIcon(icon);
  }

  function closeModal() {
    setSelectedIcon(null);
    lastTriggerRef.current?.focus();
  }

  return (
    <section id="icons" aria-labelledby="icons-heading" className="section-paper">
      <div className="container">
        <div className="gallery-head">
          <div className="split-copy">
            <h2 id="icons-heading">Twenty studio icons</h2>
            <p className="lead split-lead">
              Playful mascot, soft optical, and tech geometric. Click any icon for its 32px check.
            </p>
          </div>

          <div className="gallery-controls">
            <div role="tablist" aria-label="Filter icons by spectrum" className="gallery-group">
              {SPECTRUM_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className="dose-key"
                >
                  {item.shortLabel}
                </button>
              ))}
            </div>

            <span className="gallery-divider" aria-hidden="true" />

            <div role="tablist" aria-label="Choose icon display mode" className="gallery-group">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'ambient'}
                onClick={() => handleModeSelect('ambient')}
                className="dose-key"
              >
                Ambient
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'bare'}
                onClick={() => handleModeSelect('bare')}
                className="dose-key"
              >
                Bare
              </button>
            </div>

            <label className="gallery-scale">
              <span className={mode === 'bare' ? 'code-line' : 'gallery-scale__label'}>
                {mode === 'bare' ? `${scale}px` : 'Bare size'}
              </span>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={scaleIndex}
                onChange={(e) => handleScaleChange(SCALE_STEPS[Number(e.target.value)])}
                aria-label="Preview bare icon scale"
                aria-valuetext={`${scale} pixels`}
                className="gallery-scale__range"
              />
            </label>
          </div>
        </div>

        <div className={gridClass} data-kind="product">
          {visibleIcons.map((icon) => (
            <figure key={icon.slug} className="icon-tile">
              <div
                className={
                  mode === 'bare' ? 'icon-tile__frame icon-tile__frame--bare' : 'icon-tile__frame'
                }
              >
                {mode === 'bare' ? (
                  <span
                    className="squircle-clip block shrink-0"
                    style={{ width: scale, height: scale }}
                  >
                    <IconPicture
                      slug={icon.slug}
                      alt={`${icon.name}, ${icon.descriptor}`}
                      variant="bare"
                      size={scale}
                      sizesAttr={`${scale}px`}
                      className="h-full w-full object-cover"
                    />
                  </span>
                ) : (
                  <IconPicture
                    slug={icon.slug}
                    alt={`${icon.name}, ${icon.descriptor}`}
                    variant="ambient"
                    size={256}
                    sizesAttr="(max-width: 960px) 45vw, 280px"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <figcaption className="icon-tile__caption">
                <button
                  type="button"
                  onClick={(e) => openModal(icon, e.currentTarget)}
                  className="icon-tile__trigger"
                  aria-label={`Inspect ${icon.name}, ${icon.descriptor}`}
                >
                  {icon.name}
                </button>
                <span className="icon-tile__desc">{icon.descriptor}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {filter === 'all' ? (
          <div className="gallery-footer">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn whitespace-nowrap"
            >
              {showAll ? 'Show 8 featured icons' : 'Show all 20 icons'}
            </button>
          </div>
        ) : null}
      </div>

      {selectedIcon ? (
        <div className="modal-backdrop" onClick={closeModal}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="icon-modal-title"
            className="modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <h3 id="icon-modal-title">{selectedIcon.name}</h3>
                <p className="modal-meta">
                  {selectedIcon.descriptor}, {selectedIcon.spectrumLabel}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close icon preview"
                className="btn btn--icon"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="modal-grid">
              <div className="modal-ambient">
                <IconPicture
                  slug={selectedIcon.slug}
                  alt={`${selectedIcon.name} ambient hero card`}
                  variant="ambient"
                  size={512}
                  sizesAttr="(max-width: 960px) 90vw, 340px"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="modal-scales">
                <div className="modal-scales__row">
                  {MODAL_SCALES.map((preview) => (
                    <div key={preview.label} className="modal-scales__item">
                      <span className={`squircle-clip block ${preview.boxClass}`}>
                        <IconPicture
                          slug={selectedIcon.slug}
                          alt={`${selectedIcon.name} at ${preview.label}`}
                          variant="bare"
                          size={preview.size}
                          sizesAttr={`${preview.size}px`}
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span className="code-line">{preview.label}</span>
                    </div>
                  ))}
                </div>
                <p className="agent-slip__note">
                  Each bare squircle crop is checked at 180px, 60px, and 32px so the silhouette stays legible at small sizes.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
