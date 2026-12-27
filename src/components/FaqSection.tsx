import { useState } from 'react';
import { Plus } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/faq';

const FAQ_SCHEMA_JSON = JSON.stringify({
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
});

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-std">
      <div className="container split-row split-row--faq">
        <div className="split-copy">
          <h2 id="faq-heading">Before you run /squircle</h2>
          <p className="lead split-lead">
            MIT licensed, pure raster output, no CLI wrappers.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="faq-item">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="faq-trigger"
                  >
                    <span>{item.question}</span>
                    <Plus
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className={isOpen ? 'faq-icon faq-icon--open' : 'faq-icon'}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="faq-answer"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: FAQ_SCHEMA_JSON }}
      />
    </section>
  );
}
