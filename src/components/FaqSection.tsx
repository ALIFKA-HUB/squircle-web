import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { Check, Copy, Plus } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/faq';
import { QUICKSTART_PROMPTS } from '../data/quickstart';
import { copyTextSafely } from './CopyCommandBar';
import { SectionReveal } from './SectionReveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [copyState, setCopyState] = useState<{ id: string | null; status: 'idle' | 'copied' | 'error' }>({
    id: null,
    status: 'idle',
  });
  const timerRef = useRef<number | null>(null);
  const promptGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const faqSchemaJson = useMemo(
    () =>
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }),
    []
  );

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  async function handleCopyPrompt(id: string, prompt: string) {
    const ok = await copyTextSafely(prompt);
    setCopyState({ id, status: ok ? 'copied' : 'error' });
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopyState({ id: null, status: 'idle' });
    }, 1800);
  }

  // Zero-re-render pointer spotlight tracked once on the parent container
  function handlePromptGridMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || !promptGridRef.current) return;
    const cards = promptGridRef.current.querySelectorAll<HTMLElement>('.spotlight-card');
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--sx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--sy', `${e.clientY - rect.top}px`);
    }
  }

  const activeCopiedItem =
    copyState.id !== null ? QUICKSTART_PROMPTS.find((item) => item.id === copyState.id) : null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-quiet-rig studio-seam relative scroll-mt-14 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <SectionReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="faq-heading"
            className="text-[clamp(1.875rem,3.2vw,2.5rem)] font-semibold leading-[1.10] tracking-[-0.03em]"
          >
            <span className="text-[#8E8E93]">Start with a working prompt</span>{' '}
            <span className="text-[#F4F3EE]">and clear answers</span>
          </h2>
          <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.55] tracking-[-0.005em] text-[#8E8E93] sm:text-[17px]">
            Copy a ready-made starter into your agent chat, or scan how Squircle handles raster output and licensing.
          </p>
        </div>

        {/* Part A: 4-Card Copy-Ready Quickstart Prompt Grid with Zero-Rerender Spotlight */}
        <div
          ref={promptGridRef}
          onPointerMove={handlePromptGridMove}
          className="spotlight-grid mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {QUICKSTART_PROMPTS.map((item) => {
            const isCopied = copyState.id === item.id && copyState.status === 'copied';
            const isError = copyState.id === item.id && copyState.status === 'error';

            return (
              <article
                key={item.id}
                className="bento-card spotlight-card flex flex-col justify-between gap-4 rounded-2xl p-5"
              >
                <div className="relative z-10">
                  <span className="font-mono text-[11px] font-medium text-[#82828A]">
                    {item.tag}
                  </span>
                  <h3 className="mt-1.5 text-[16px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#F4F3EE]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#8E8E93]">
                    {item.summary}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col gap-3">
                  <div className="rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-3">
                    <code className="block break-words font-mono text-[12px] leading-[1.55] text-[#F4F3EE]">
                      {item.prompt}
                    </code>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(item.id, item.prompt)}
                    aria-label={isCopied ? `${item.label} prompt copied` : `Copy ${item.label} prompt`}
                    className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#1C1C21] px-3 text-[12.5px] font-medium text-[#F4F3EE] transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.22] hover:bg-[#222228] active:scale-[0.98]"
                  >
                    {isCopied ? (
                      <>
                        <Check size={14} weight="bold" className="text-[#D9F99D]" aria-hidden="true" />
                        <span className="text-[#D9F99D]">Copied</span>
                      </>
                    ) : isError ? (
                      <span>Select prompt</span>
                    ) : (
                      <>
                        <Copy size={14} weight="regular" className="text-[#8E8E93]" aria-hidden="true" />
                        <span>Copy prompt</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <span className="sr-only" aria-live="polite">
          {copyState.status === 'copied' && activeCopiedItem
            ? `${activeCopiedItem.label} prompt copied to clipboard.`
            : copyState.status === 'error'
              ? 'Clipboard unavailable. Please select and copy manually.'
              : ''}
        </span>

        {/* Part B: Accessible 6-Item Smooth Grid Accordion with 1px Lime Active Top Rule */}
        <div className="mx-auto mt-14 max-w-3xl">
          <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F4F3EE] sm:text-[24px]">
            Common questions
          </h3>

          <div className="mt-6 border-b border-white/[0.08]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`border-t transition-colors duration-200 motion-reduce:transition-none ${
                    isOpen ? 'border-[#FF4F2B]' : 'border-white/[0.08]'
                  }`}
                >
                  <h4>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="flex w-full cursor-pointer items-center gap-3.5 py-5 text-left transition-colors duration-150 hover:text-[#F4F3EE]"
                    >
                      <span
                        className={`inline-flex shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none ${
                          isOpen ? 'rotate-45 text-[#FF4F2B]' : 'rotate-0 text-[#8E8E93]'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={16} weight="bold" />
                      </span>
                      <span className="text-[15.5px] font-medium leading-[1.4] text-[#F4F3EE]">
                        {item.question}
                      </span>
                    </button>
                  </h4>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className={`overflow-hidden ${isOpen ? 'visible' : 'invisible'}`}>
                      <p className="pb-5 pl-[30px] pr-4 text-[15px] leading-[1.6] text-[#8E8E93]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionReveal>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqSchemaJson }}
      />
    </section>
  );
}
