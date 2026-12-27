export interface QuickstartPrompt {
  id: string;
  label: string;
  tag: string;
  summary: string;
  prompt: string;
}

// Verbatim quickstart prompts from ALIFKA-HUB/squircle README.md
export const QUICKSTART_PROMPTS: QuickstartPrompt[] = [
  {
    id: 'guided',
    label: 'Guided repo run',
    tag: 'Repo-aware',
    summary: 'Reads README.md and theme tokens before running up to 5 A/B/C branches.',
    prompt: '/squircle',
  },
  {
    id: 'idea-only',
    label: 'Start from an idea',
    tag: 'No repo',
    summary: 'Works straight from a product sentence in an empty agent chat.',
    prompt: '/squircle Create an icon for a focus timer that helps people finish one task at a time.',
  },
  {
    id: 'fast-track',
    label: 'Fast-track brief',
    tag: 'Minimal turns',
    summary: 'Skips open discovery and jumps straight to the Icon Direction Lock.',
    prompt:
      '/squircle Fast-track. Single hero card for a reading app: an open book folded like a resting bird, warm ivory and deep forest green, Soft Tactile Studio finish.',
  },
  {
    id: 'board-upgrade',
    label: 'Instant 3×3 upgrade',
    tag: 'Post-hero',
    summary: 'Locks your approved hero card as the identity anchor and skips discovery.',
    prompt: 'Upgrade this hero card to a 3×3 Full Icon-System Board.',
  },
];
