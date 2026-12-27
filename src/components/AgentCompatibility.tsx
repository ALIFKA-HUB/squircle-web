import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, Copy } from '@phosphor-icons/react';
import { AGENT_TABS, type AgentTab } from '../data/agents';
import { ICON_BY_SLUG } from '../data/icons';
import { GITHUB_SKILL_URL } from '../lib/site';
import { copyTextSafely } from './CopyCommandBar';
import { IconPicture } from './IconPicture';

export function AgentCompatibility() {
  const [activeId, setActiveId] = useState<AgentTab['id']>(AGENT_TABS[0].id);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    setCopyStatus('idle');
  }, [activeId]);

  const activeAgent = AGENT_TABS.find((tab) => tab.id === activeId) ?? AGENT_TABS[0];
  const previewIcon = ICON_BY_SLUG[activeAgent.previewSlug];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % AGENT_TABS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + AGENT_TABS.length) % AGENT_TABS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = AGENT_TABS.length - 1;
    else return;
    event.preventDefault();
    const nextTab = AGENT_TABS[nextIndex];
    setActiveId(nextTab.id);
    document.getElementById(`agent-tab-${nextTab.id}`)?.focus();
  }

  async function handleCopyInvoke() {
    const ok = await copyTextSafely(activeAgent.sampleInvoke);
    setCopyStatus(ok ? 'copied' : 'error');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyStatus('idle'), 1800);
  }

  const copyLabel =
    copyStatus === 'copied'
      ? 'Copied'
      : copyStatus === 'error'
        ? 'Select text'
        : 'Copy prompt';

  return (
    <section id="agents" aria-labelledby="agents-heading" className="plastic-band--sky">
      <div className="container">
        <div className="agent-band__head">
          <div className="split-copy">
            <h2 id="agents-heading">Five coding agents, one skill file</h2>
            <p className="lead split-lead">
              One Markdown skill wired to your workspace image tool.
            </p>
          </div>

          <div role="tablist" aria-label="Choose coding agent" className="agent-keys">
            {AGENT_TABS.map((tab, index) => {
              const isActive = tab.id === activeAgent.id;
              return (
                <button
                  key={tab.id}
                  id={`agent-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`agent-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className="dose-key"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`agent-panel-${activeAgent.id}`}
          role="tabpanel"
          aria-labelledby={`agent-tab-${activeAgent.id}`}
          className="dose-sheet agent-slip"
        >
          <div className="agent-slip__main">
            <h3>{activeAgent.label}</h3>

            <div className="agent-slip__cmd-row">
              <code className="agent-slip__cmd">
                <span className="cmd-strip__prompt" aria-hidden="true">
                  &gt;
                </span>
                {activeAgent.sampleInvoke}
              </code>
              <button
                type="button"
                onClick={handleCopyInvoke}
                className="dose-key whitespace-nowrap"
                aria-label={copyStatus === 'copied' ? 'Sample prompt copied' : 'Copy sample prompt'}
              >
                {copyStatus === 'copied' ? (
                  <Check size={15} weight="bold" aria-hidden="true" />
                ) : (
                  <Copy size={15} weight="regular" aria-hidden="true" />
                )}
                <span>{copyLabel}</span>
              </button>
            </div>

            <p className="agent-slip__note">{activeAgent.runtimeNote}</p>

            <div className="agent-slip__foot">
              <a
                href={GITHUB_SKILL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Read SKILL.md
              </a>
            </div>
          </div>

          <div className="agent-slip__output">
            <div className="agent-slip__output-left">
              <span className="squircle-clip block h-16 w-16 shrink-0">
                <IconPicture
                  slug={activeAgent.previewSlug}
                  alt={`${previewIcon?.name ?? activeAgent.label} generated icon`}
                  variant="bare"
                  size={64}
                  sizesAttr="64px"
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="min-w-0">
                <p className="agent-slip__file">{activeAgent.outputFile}</p>
                <p className="agent-slip__format">
                  {previewIcon ? `${previewIcon.spectrumLabel}, ${activeAgent.outputFormat}` : activeAgent.outputFormat}
                </p>
              </div>
            </div>
            <span className="code-line">85+/100</span>
          </div>
        </div>

        <span className="visually-hidden" aria-live="polite">
          {copyStatus === 'copied'
            ? 'Sample prompt copied to clipboard.'
            : copyStatus === 'error'
              ? 'Clipboard unavailable. Select and copy manually.'
              : ''}
        </span>
      </div>
    </section>
  );
}
