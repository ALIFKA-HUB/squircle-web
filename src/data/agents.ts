import { INSTALL_COMMAND } from '../lib/site';

export type AgentIconKey = 'terminal' | 'code' | 'cursor' | 'brackets' | 'sparkle';

export interface AgentTraceStep {
  call: string;
  detail: string;
  accent?: boolean;
}

export interface AgentTab {
  id: 'claude' | 'codex' | 'cursor' | 'opencode' | 'antigravity';
  label: string;
  sessionHandle: string;
  trigger: string;
  iconKey: AgentIconKey;
  previewSlug: string;
  outputFile: string;
  outputFormat: string;
  tip: string;
  installCommand: string;
  sampleInvoke: string;
  runtimeNote: string;
  trace: AgentTraceStep[];
}

export const AGENT_TABS: AgentTab[] = [
  {
    id: 'claude',
    label: 'Claude Code',
    sessionHandle: 'claude-code / squircle',
    trigger: '/squircle',
    iconKey: 'terminal',
    previewSlug: '01-nori',
    outputFile: '01-nori.png',
    outputFormat: '1:1 Hero Card',
    tip: 'Invoke inside any repo or empty session to start the 5-line project read.',
    installCommand: INSTALL_COMMAND,
    sampleInvoke: '/squircle',
    runtimeNote: 'Reads local README.md and theme tokens before asking branch-by-branch A/B/C questions.',
    trace: [
      {
        call: 'Skill(squircle)',
        detail: 'Loaded discovery.md and visual-direction.md',
      },
      {
        call: 'Read(README.md, index.css)',
        detail: '5-line Project read ready: Nori calm habit-pet tracker',
      },
      {
        call: 'GrillMe(A/B/C)',
        detail: 'Locked Playful Mascot / Soft Tactile Studio on matcha bands',
      },
      {
        call: 'Critique(1024..32px)',
        detail: '92/100 Passed, 0 hard-gate failures, 0 revisions',
        accent: true,
      },
    ],
  },
  {
    id: 'codex',
    label: 'Codex',
    sessionHandle: 'codex / squircle',
    trigger: '$squircle',
    iconKey: 'code',
    previewSlug: '15-pulse',
    outputFile: '15-pulse.png',
    outputFormat: '1:1 Hero Card',
    tip: 'Call the skill by name or attach a reference image to steer the style dial.',
    installCommand: INSTALL_COMMAND,
    sampleInvoke: '$squircle Create a Tech Geometric telemetry icon with folded pine bands.',
    runtimeNote: 'Supports reference similarity dials (30 / 50 / 70 / 85%) with protected signature exclusions.',
    trace: [
      {
        call: 'Skill(squircle)',
        detail: 'Parsed inline brief and skipped redundant discovery branches',
      },
      {
        call: 'Lock(Direction)',
        detail: 'Tech Geometric / matte-satin fold, zero brushed-metal drift',
      },
      {
        call: 'Generate(1:1)',
        detail: 'Rendered 15-pulse.png over diagonal stepped pine backdrop',
      },
      {
        call: 'Critique(1024..32px)',
        detail: '91/100 Passed, crisp contrast at 32px',
        accent: true,
      },
    ],
  },
  {
    id: 'cursor',
    label: 'Cursor',
    sessionHandle: 'cursor-agent / squircle',
    trigger: '/squircle',
    iconKey: 'cursor',
    previewSlug: '09-lumen',
    outputFile: '09-lumen.png',
    outputFormat: '1:1 Hero Card',
    tip: 'Trigger in Agent chat with raster image generation enabled in your workspace.',
    installCommand: INSTALL_COMMAND,
    sampleInvoke: '/squircle Fast-track. Single hero card for an ambient soundscape app.',
    runtimeNote: 'Uses the workspace image tool directly, or returns the finalized Icon Direction Lock and prompt.',
    trace: [
      {
        call: 'Skill(squircle)',
        detail: 'Fast-track detected, moved straight to Icon Direction Lock',
      },
      {
        call: 'Lock(Direction)',
        detail: 'Soft Optical / 3 translucent color discs on opaque white tile',
      },
      {
        call: 'Generate(1:1)',
        detail: 'Rendered 09-lumen.png with clean concentric studio rings',
      },
      {
        call: 'Critique(1024..32px)',
        detail: '90/100 Passed, zero smoky nebula fog',
        accent: true,
      },
    ],
  },
  {
    id: 'opencode',
    label: 'OpenCode',
    sessionHandle: 'opencode / squircle',
    trigger: '/squircle',
    iconKey: 'brackets',
    previewSlug: '01-nori',
    outputFile: '01-nori-board-3x3.png',
    outputFormat: '3×3 System Board',
    tip: 'Run from your project root so Squircle can read README and theme tokens.',
    installCommand: INSTALL_COMMAND,
    sampleInvoke: '/squircle Upgrade this hero card to a 3×3 Full Icon-System Board.',
    runtimeNote: 'Standalone Markdown skill requiring zero external companion skills or provider wrappers.',
    trace: [
      {
        call: 'Skill(squircle)',
        detail: 'Hero-to-Board upgrade mode, skipped discovery completely',
      },
      {
        call: 'Anchor(Image 1)',
        detail: 'Locked approved 01-nori.png silhouette and proportions',
      },
      {
        call: 'Generate(4:3 Board)',
        detail: 'Built 9 matched panels: hero, grid, light/dark, dock, 32px',
      },
      {
        call: 'Critique(Board lock)',
        detail: 'Identity lock verified across all 9 panels',
        accent: true,
      },
    ],
  },
  {
    id: 'antigravity',
    label: 'Antigravity',
    sessionHandle: 'antigravity / squircle',
    trigger: '/squircle',
    iconKey: 'sparkle',
    previewSlug: '12-prism',
    outputFile: '12-prism.png',
    outputFormat: '1:1 Hero Card',
    tip: 'Uses the built-in raster image generator automatically with zero CLI wrappers.',
    installCommand: INSTALL_COMMAND,
    sampleInvoke: '/squircle Design a Soft Optical color studio icon over crisp studio rings.',
    runtimeNote: 'Generates the hero card, scores 85+/100 across 1024 to 32px, and caps auto-revisions at 2 passes.',
    trace: [
      {
        call: 'Skill(squircle)',
        detail: 'Loaded visual-direction.md and generation.md',
      },
      {
        call: 'Lock(Direction)',
        detail: 'Soft Optical prism mass with 8 to 15% squircle margin',
      },
      {
        call: 'Generate(1:1)',
        detail: 'Invoked native raster image generator with zero CLI wrappers',
      },
      {
        call: 'Critique(1024..32px)',
        detail: '89/100 Passed, max 2 auto-revision passes respected',
        accent: true,
      },
    ],
  },
];

export const SCOPE_BOUNDARIES = {
  included: [
    'Pure raster image generation using your host agent tool',
    'Standalone skill with zero provider CLIs or export scripts',
    'No-tool fallback outputs the completed Icon Direction Lock and prompt',
  ],
  excluded: [
    'SVG or vector code generation',
    'Xcode .appiconset, Android adaptive XML, favicons, or manifests',
    'Corporate identity decks, lanyards, browser chrome, or stock mockups',
  ],
} as const;
