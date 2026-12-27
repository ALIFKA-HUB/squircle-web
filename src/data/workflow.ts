export interface WorkflowOption {
  key: 'A' | 'B' | 'C';
  label: string;
  detail: string;
  recommended?: boolean;
}

export interface WorkflowScenario {
  id: 'nori' | 'lumen' | 'pulse';
  slug: string;
  name: string;
  spectrumLabel: string;
  hasBoardAsset: boolean;
  projectRead: Array<{ label: string; value: string }>;
  discoveryQuestion: string;
  discoveryOptions: WorkflowOption[];
  discoveryWhy: string;
  lockSummary: Array<{ label: string; value: string }>;
  review: {
    score: string;
    revisions: string;
    status: string;
    note: string;
  };
  upgradePrompt: string;
  palette: Array<{ name: string; hex: string }>;
}

export interface WorkflowStepMeta {
  number: string;
  label: string;
  refFile: string;
}

export interface BentoSpectrumSample {
  slug: string;
  label: string;
  spectrum: string;
}

export interface RevisionTraceRow {
  pass: string;
  score: string;
  status: 'fail' | 'pass';
  note: string;
}

export const WORKFLOW_STEPS: WorkflowStepMeta[] = [
  { number: '01', label: 'Project Read', refFile: 'discovery.md' },
  { number: '02', label: 'Grill-Me A/B/C', refFile: 'discovery.md' },
  { number: '03', label: 'Hero Lock & Review', refFile: 'critique.md' },
  { number: '04', label: '3×3 Upgrade', refFile: 'generation.md' },
];

export const REPO_SIGNAL_CHIPS = [
  'README.md',
  'package.json',
  'index.css',
  'theme tokens',
] as const;

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'nori',
    slug: '01-nori',
    name: 'Nori',
    spectrumLabel: 'Playful Mascot',
    hasBoardAsset: true,
    projectRead: [
      { label: 'Product', value: 'Nori, a calm daily habit-pet tracker' },
      { label: 'Audience', value: 'Everyday builders wanting warm, gentle streak cues' },
      { label: 'Icon seed', value: 'Rounded onigiri + calm smile + soft warmth' },
      { label: 'Visual DNA', value: 'Warm cream, deep nori green, soft blush, matcha bands' },
      { label: 'Direction', value: 'Playful Mascot with Soft Tactile Studio finish' },
    ],
    discoveryQuestion: 'Which visual hook should anchor the Nori silhouette?',
    discoveryOptions: [
      {
        key: 'A',
        label: 'Smiling onigiri with crisp nori wrap',
        detail: 'Soft matte-satin volume, rosy cheek blush, curved matcha-cream bands.',
        recommended: true,
      },
      {
        key: 'B',
        label: 'Sleepy bento lid peeking open',
        detail: 'Minimal geometric cutout inside a warm moss-green tile.',
      },
      {
        key: 'C',
        label: 'Pure Flat 2D onigiri silhouette',
        detail: 'Zero shading, solid cream fill on a quiet sage field.',
      },
    ],
    discoveryWhy: 'The nori wrap anchors the bottom mass so the silhouette reads cleanly even at 32px.',
    lockSummary: [
      { label: 'Spectrum', value: 'Playful Mascot / Soft Tactile Studio' },
      { label: 'Silhouette', value: '3 broad rounded forms, 8 to 15% safety margin' },
      { label: 'Background', value: 'Layered curved matcha-cream tonal bands' },
      { label: 'Palette', value: '#FAF6EE / #1E2421 / #F48B82 / #C9D8B6' },
    ],
    review: {
      score: '92/100',
      revisions: '0 passes',
      status: 'Accepted',
      note: 'Estimated multiscale check: silhouette holds cleanly at 32px with zero hardware drift.',
    },
    upgradePrompt: 'Upgrade this hero card to a 3×3 Full Icon-System Board.',
    palette: [
      { name: 'Cream', hex: '#FAF6EE' },
      { name: 'Nori', hex: '#1E2421' },
      { name: 'Blush', hex: '#F48B82' },
      { name: 'Matcha', hex: '#C9D8B6' },
    ],
  },
  {
    id: 'lumen',
    slug: '09-lumen',
    name: 'Lumen',
    spectrumLabel: 'Soft Optical',
    hasBoardAsset: false,
    projectRead: [
      { label: 'Product', value: 'Lumen, a layered ambient soundscape mixer' },
      { label: 'Audience', value: 'Listeners blending rain, warmth, and tone layers' },
      { label: 'Icon seed', value: 'Three optical discs + additive overlap + clarity' },
      { label: 'Visual DNA', value: 'Crisp studio white base with red, blue, emerald glass' },
      { label: 'Direction', value: 'Soft Optical / Liquid Glass on an opaque tile' },
    ],
    discoveryQuestion: 'How should the optical layers stay crisp at small sizes?',
    discoveryOptions: [
      {
        key: 'A',
        label: 'Three thick translucent color lenses',
        detail: 'Clean overlap intersections over opaque studio white and soft grey arcs.',
        recommended: true,
      },
      {
        key: 'B',
        label: 'Single circular lens over tonal stripes',
        detail: 'Refractive distortion across horizontal blue-amber bands.',
      },
      {
        key: 'C',
        label: 'Flat overlapping color circles',
        detail: 'Pure Flat 2D Graphic with zero refraction or highlight.',
      },
    ],
    discoveryWhy: 'Opaque white keeps the translucent discs luminous and avoids muddy dark-mode glass outlines.',
    lockSummary: [
      { label: 'Spectrum', value: 'Soft Optical / Liquid Glass' },
      { label: 'Silhouette', value: '3 overlapping sculptural discs, opaque tile' },
      { label: 'Background', value: 'Soft concentric light-grey graphic rings' },
      { label: 'Palette', value: '#F7F8FA / #2563EB / #F24E4E / #10B981' },
    ],
    review: {
      score: '90/100',
      revisions: '0 passes',
      status: 'Accepted',
      note: 'Estimated multiscale check: crisp optical overlap, zero smoky nebula fog.',
    },
    upgradePrompt: 'Upgrade this hero card to a 2×3 Landscape Board.',
    palette: [
      { name: 'Tile', hex: '#F7F8FA' },
      { name: 'Cobalt', hex: '#2563EB' },
      { name: 'Coral', hex: '#F24E4E' },
      { name: 'Emerald', hex: '#10B981' },
    ],
  },
  {
    id: 'pulse',
    slug: '15-pulse',
    name: 'Pulse',
    spectrumLabel: 'Tech Geometric',
    hasBoardAsset: false,
    projectRead: [
      { label: 'Product', value: 'Pulse, a lightweight uptime and telemetry monitor' },
      { label: 'Audience', value: 'Developers scanning service health at a glance' },
      { label: 'Icon seed', value: 'Bold signal peak + folded ribbon + quiet speed' },
      { label: 'Visual DNA', value: 'Deep pine slate, crisp white, cyan accent bands' },
      { label: 'Direction', value: 'Tech / Minimalist Geometric in matte-satin finish' },
    ],
    discoveryQuestion: 'Which graphic construction best avoids brushed-metal hardware cliches?',
    discoveryOptions: [
      {
        key: 'A',
        label: 'Two-tone folded matte-satin waveform',
        detail: 'Thick rounded stroke, gentle shadow lift, diagonal pine bands.',
        recommended: true,
      },
      {
        key: 'B',
        label: 'Offset radar crosshair emblem',
        detail: 'Minimal concentric brackets framing a single central dot.',
      },
      {
        key: 'C',
        label: 'Flat monochrome signal cut',
        detail: 'Crisp Pure Flat 2D vector silhouette with zero lift.',
      },
    ],
    discoveryWhy: 'A thick matte-satin fold reads tactile and architectural without drifting into CGI gauges.',
    lockSummary: [
      { label: 'Spectrum', value: 'Tech Geometric / Soft Tactile Studio' },
      { label: 'Silhouette', value: '2 interlocking folded stroke segments' },
      { label: 'Background', value: 'Diagonal stepped deep-pine tonal bands' },
      { label: 'Palette', value: '#092B29 / #F4F8F7 / #26E6D0 / #0F3E3B' },
    ],
    review: {
      score: '91/100',
      revisions: '0 passes',
      status: 'Accepted',
      note: 'Estimated multiscale check: strong luminance contrast at 32px, non-empty backdrop.',
    },
    upgradePrompt: 'Upgrade this hero card to a 2×2 Compact Board.',
    palette: [
      { name: 'Pine', hex: '#092B29' },
      { name: 'Ice', hex: '#F4F8F7' },
      { name: 'Cyan', hex: '#26E6D0' },
      { name: 'Band', hex: '#0F3E3B' },
    ],
  },
];

export const RUBRIC_ROWS = [
  { label: 'Silhouette and recognition', weight: 30, scales: '4 / 6 / 8 / 12' },
  { label: 'Signature hook and originality', weight: 20, scales: '6 / 5 / 5 / 4' },
  { label: 'Color and tonal separation', weight: 20, scales: '4 / 4 / 5 / 7' },
  { label: 'Studio surface and lighting restraint', weight: 15, scales: '8 / 4 / 2 / 1' },
  { label: 'Composition and graphic backdrop', weight: 15, scales: '8 / 4 / 2 / 1' },
];

export const REVISION_TRACE: RevisionTraceRow[] = [
  { pass: 'Pass 1', score: '79/100', status: 'fail', note: '32px silhouette too soft' },
  { pass: 'Pass 2', score: '91/100', status: 'pass', note: '1 variable tightened' },
];

export const HARD_GATES_ACCEPTED = [
  'Soft Tactile Studio or requested Flat 2D',
  '32px silhouette survival with zero stray text',
  'Reference dial (30 / 50 / 70 / 85%) with 3+ structural diffs',
] as const;

export const HARD_GATES_BANNED = [
  'Machined titanium, brushed steel, camera lenses',
  'Metallic gears, fluted dials, sci-fi turbines',
  'Smoky neon nebula fog and harsh lens flares',
  'Watermarks, creator badges, browser chrome, lanyards',
] as const;

export const BENTO_DISCOVERY_POINTS = [
  'Reads README.md, manifests, and theme tokens silently',
  'Asks at most 5 focused A / B / C discovery branches',
  'Supports Fast-Track or Surprise Me when brief is clear',
  'Skips discovery entirely on Hero-to-Board upgrades',
];

// All 20 showcase icons are Soft Tactile Studio; Pure Flat 2D Graphic is an explicit discovery option.
export const BENTO_SPECTRUM_TRIO: BentoSpectrumSample[] = [
  { slug: '07-kibo', label: 'Kibo', spectrum: 'Mascot' },
  { slug: '10-vela', label: 'Vela', spectrum: 'Optical' },
  { slug: '16-lockdiff', label: 'Lockdiff', spectrum: 'Tech' },
];

export const BENTO_FLAT_NOTE =
  'All 20 icons on this site use the default Soft Tactile Studio finish. Pure Flat 2D Graphic is offered explicitly during Branch 3 discovery or upfront by request.';
