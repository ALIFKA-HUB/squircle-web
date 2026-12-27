import { useEffect, useRef, useState } from 'react';
import { BOARD_MODES, BOARD_PANELS, NORI_SWATCHES } from '../data/board';
import { copyTextSafely } from './CopyCommandBar';

const SWATCH_CLASS: Record<string, string> = {
  Cream: 'swatch-chip swatch-chip--cream',
  Nori: 'swatch-chip swatch-chip--nori',
  Blush: 'swatch-chip swatch-chip--blush',
  Matcha: 'swatch-chip swatch-chip--matcha',
};

export function BoardInspector() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopyHex(hex: string) {
    const ok = await copyTextSafely(hex);
    if (!ok) return;
    setCopiedHex(hex);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedHex(null), 1500);
  }

  const activePanel = BOARD_PANELS[activeIdx];

  return (
    <section id="board" aria-labelledby="board-heading" className="section-band">
      <div className="container split-row">
        <div className="split-copy">
          <h2 id="board-heading">One hero becomes nine panels</h2>
          <p className="lead split-lead">
            Approve one hero card, then request a board without restarting discovery.
          </p>

          <table className="spec-table">
            <thead>
              <tr>
                <th scope="col">Board</th>
                <th scope="col" className="num">Ratio</th>
                <th scope="col" className="num">Panels</th>
              </tr>
            </thead>
            <tbody>
              {BOARD_MODES.map((mode) => (
                <tr key={mode.id}>
                  <td>{mode.label}</td>
                  <td className="num">{mode.ratio}</td>
                  <td className="num">{mode.panels}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="palette-block">
            <p className="palette-block__label">Nori palette</p>
            <div className="swatch-row" aria-label="Nori color palette">
              {NORI_SWATCHES.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    aria-label={`Copy ${swatch.name} color ${swatch.hex}`}
                    className="dose-key"
                  >
                    <span className={SWATCH_CLASS[swatch.name] ?? 'swatch-chip'} aria-hidden="true" />
                    <span className="code-line">{isCopied ? 'Copied' : swatch.hex}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <figure className="board-proof" data-kind="product">
          <div className="plastic plastic--butter board-tray">
            <div className="board-frame">
              <picture className="block h-full w-full">
                <source
                  type="image/avif"
                  srcSet="/assets/boards/01-nori-board-3x3-960.avif 960w, /assets/boards/01-nori-board-3x3-1448.avif 1448w"
                  sizes="(max-width: 960px) 92vw, 760px"
                />
                <source
                  type="image/webp"
                  srcSet="/assets/boards/01-nori-board-3x3-960.webp 960w, /assets/boards/01-nori-board-3x3-1448.webp 1448w"
                  sizes="(max-width: 960px) 92vw, 760px"
                />
                <img
                  src="/assets/boards/01-nori-board-3x3-1448.webp"
                  alt="01-nori 3×3 full icon-system board showing panels 01 through 09"
                  width={1448}
                  height={1086}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>

              {BOARD_PANELS.map((panel, index) => (
                <button
                  key={panel.number}
                  type="button"
                  onClick={() => setActiveIdx(index)}
                  onMouseEnter={() => setActiveIdx(index)}
                  onFocus={() => setActiveIdx(index)}
                  aria-label={`Inspect panel ${panel.number}: ${panel.title}`}
                  aria-pressed={index === activeIdx}
                  style={{
                    left: panel.box.left,
                    top: panel.box.top,
                    width: panel.box.width,
                    height: panel.box.height,
                  }}
                  className="board-hotspot"
                />
              ))}
            </div>
          </div>

          <div className="board-panel-keys" role="group" aria-label="Select board panel">
            {BOARD_PANELS.map((panel, index) => (
              <button
                key={panel.number}
                type="button"
                aria-pressed={index === activeIdx}
                onClick={() => setActiveIdx(index)}
                className="dose-key dose-key--compact"
              >
                <span className="code-line">{panel.number}</span>
              </button>
            ))}
          </div>

          <figcaption className="board-caption">
            <p className="board-caption__title">
              <span className="code-line">{activePanel.number}</span> {activePanel.title}
            </p>
            <p className="board-caption__desc">{activePanel.description}</p>
          </figcaption>
        </figure>
      </div>

      <span className="visually-hidden" aria-live="polite">
        {copiedHex ? `Copied color ${copiedHex}` : ''}
      </span>
    </section>
  );
}
