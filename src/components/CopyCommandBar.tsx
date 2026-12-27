import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from '@phosphor-icons/react';
import { INSTALL_COMMAND } from '../lib/site';

export async function copyTextSafely(text: string): Promise<boolean> {
  if (!navigator.clipboard || !window.isSecureContext) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export interface CopyCommandBarProps {
  command?: string;
  compact?: boolean;
  className?: string;
  primary?: boolean;
  onInk?: boolean;
  prefix?: string;
  buttonLabel?: string;
}

export function CopyCommandBar({
  command = INSTALL_COMMAND,
  className = '',
  primary = false,
  onInk = false,
  prefix = '$',
  buttonLabel = 'Copy install',
}: CopyCommandBarProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await copyTextSafely(command);
    setStatus(ok ? 'copied' : 'error');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus('idle'), 1800);
  }

  const buttonClass = primary
    ? 'btn btn--primary'
    : onInk
      ? 'btn btn--on-ink'
      : 'btn';

  return (
    <div className={`${onInk ? 'cmd-bar cmd-bar--on-ink' : 'cmd-bar'} ${className}`.trim()}>
      <code className="cmd-bar__code">
        {prefix ? (
          <span className="cmd-strip__prompt" aria-hidden="true">
            {prefix}
          </span>
        ) : null}
        {command}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className={buttonClass}
        aria-label={status === 'copied' ? 'Command copied' : buttonLabel}
      >
        {status === 'copied' ? (
          <>
            <Check size={16} weight="bold" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : status === 'error' ? (
          <span>Select text</span>
        ) : (
          <>
            <Copy size={16} weight="regular" aria-hidden="true" />
            <span>{buttonLabel}</span>
          </>
        )}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {status === 'copied'
          ? 'Command copied to clipboard.'
          : status === 'error'
            ? 'Clipboard unavailable. Select and copy manually.'
            : ''}
      </span>
    </div>
  );
}
