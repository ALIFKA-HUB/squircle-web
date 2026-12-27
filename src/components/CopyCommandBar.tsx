import { useState, useRef, useEffect } from 'react';
import { Check, Copy } from '@phosphor-icons/react';
import { INSTALL_COMMAND } from '../lib/site';

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export interface CopyCommandBarProps {
  command?: string;
  compact?: boolean;
  variant?: 'default' | 'glass';
  prefix?: string;
  className?: string;
}

export function CopyCommandBar({
  command = INSTALL_COMMAND,
  compact = false,
  variant = 'default',
  prefix = '$',
  className = '',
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

  const surfaceClass =
    variant === 'glass'
      ? 'glass-command rounded-2xl'
      : 'rounded-xl border border-white/[0.08] bg-[#0B0B0D]';

  const paddingClass =
    variant === 'glass'
      ? compact
        ? 'px-3.5 py-2.5'
        : 'px-4 py-3 sm:px-5 sm:py-3.5'
      : compact
        ? 'px-3 py-2.5'
        : 'px-3.5 py-3';

  return (
    <div className={`flex items-center justify-between gap-3 ${surfaceClass} ${paddingClass} ${className}`}>
      <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto">
        <code className="block whitespace-nowrap font-mono text-[12.5px] text-[#F4F3EE] tabular-nums sm:text-[13px]">
          {prefix ? <span className="mr-2 select-none font-medium text-[#FF4F2B]">{prefix}</span> : null}
          {command}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={status === 'copied' ? 'Command copied' : 'Copy command'}
        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#1C1C21] px-3 py-1.5 text-[12.5px] font-medium text-[#F4F3EE] transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.22] hover:bg-[#222228] active:scale-[0.98]"
      >
        {status === 'copied' ? (
          <>
            <Check size={14} weight="bold" className="text-[#D9F99D]" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : status === 'error' ? (
          <span>Select</span>
        ) : (
          <>
            <Copy size={14} weight="regular" className="text-[#8E8E93]" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === 'copied'
          ? 'Command copied to clipboard.'
          : status === 'error'
            ? 'Clipboard unavailable. Please select and copy manually.'
            : ''}
      </span>
    </div>
  );
}
