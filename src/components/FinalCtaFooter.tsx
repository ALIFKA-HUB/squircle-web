import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from '@phosphor-icons/react';
import {
  GITHUB_README_URL,
  GITHUB_REPO_URL,
  GITHUB_SKILL_URL,
  INSTALL_COMMAND,
  NAV_LINKS,
} from '../lib/site';
import { copyTextSafely } from './CopyCommandBar';

export function FinalCtaFooter() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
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
    <div>
      <section aria-labelledby="cta-heading" className="band--ink">
        <div className="container ink-close__inner">
          <h2 id="cta-heading">Install once. Ship cohesive icons.</h2>
          <p className="lead ink-close__sub">
            Open source under the MIT license.
          </p>

          <div className="ink-close__bar">
            <div className="cmd-strip cmd-strip--on-ink ink-close__cmd">
              <code className="cmd-strip__code">
                <span className="cmd-strip__prompt" aria-hidden="true">
                  $
                </span>
                {INSTALL_COMMAND}
              </code>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="btn btn--on-ink whitespace-nowrap"
              aria-label={copyStatus === 'copied' ? 'Install command copied' : 'Copy install command'}
            >
              {copyStatus === 'copied' ? (
                <Check size={16} weight="bold" aria-hidden="true" />
              ) : (
                <Copy size={16} weight="regular" aria-hidden="true" />
              )}
              <span>{copyLabel}</span>
            </button>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-link--on-ink"
            >
              View on GitHub
            </a>
          </div>

          <span className="visually-hidden" aria-live="polite">
            {copyStatus === 'copied'
              ? 'Install command copied to clipboard.'
              : copyStatus === 'error'
                ? 'Clipboard unavailable. Select and copy manually.'
                : ''}
          </span>
        </div>
      </section>

      <footer className="letter-footer">
        <div className="container letter-footer__inner">
          <p className="letter-footer__signoff">
            squircle is an open-source MIT skill by ALIFKA-HUB.
          </p>

          <nav aria-label="Footer navigation" className="letter-footer__links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="letter-footer__link">
                {link.label}
              </a>
            ))}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="letter-footer__link"
            >
              ALIFKA-HUB/squircle
            </a>
            <a
              href={GITHUB_SKILL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="letter-footer__link"
            >
              skills/squircle/SKILL.md
            </a>
            <a
              href={GITHUB_README_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="letter-footer__link"
            >
              README
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
