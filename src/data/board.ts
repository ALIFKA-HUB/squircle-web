export interface BoardPanel {
  number: string;
  shortLabel: string;
  title: string;
  description: string;
  box: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
}

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface BoardModeSpec {
  id: '2x2' | '2x3' | '3x3';
  label: string;
  ratio: string;
  panels: string;
  summary: string;
}

export const BOARD_MODES: BoardModeSpec[] = [
  {
    id: '2x2',
    label: '2×2 compact board',
    ratio: '1:1',
    panels: '4 panels',
    summary: 'Includes the hero card, a dark or tinted state, a home-screen dock preview, and a palette callout.',
  },
  {
    id: '2x3',
    label: '2×3 landscape board',
    ratio: '3:2',
    panels: '6 panels',
    summary: 'Includes the hero card, matched light, dark, and tinted states, a dock preview, and a palette callout.',
  },
  {
    id: '3x3',
    label: '3×3 full icon-system board',
    ratio: '4:3',
    panels: '9 panels',
    summary: 'Adds the construction grid, a 180, 60, and 32px scale strip, the extended background, and a notification pill.',
  },
];

export const NORI_SWATCHES: PaletteSwatch[] = [
  { name: 'Cream', hex: '#FAF6EE' },
  { name: 'Nori', hex: '#1E2421' },
  { name: 'Blush', hex: '#F48B82' },
  { name: 'Matcha', hex: '#C9D8B6' },
];

// Measured directly from 01-nori-board-3x3.png (1448x1086 px) dark charcoal gutters.
const COLS = [
  { left: 0.552, width: 32.666 },
  { left: 33.702, width: 32.528 },
  { left: 66.782, width: 32.597 },
] as const;

const ROWS = [
  { top: 0.737, height: 32.505 },
  { top: 33.794, height: 32.228 },
  { top: 66.667, height: 32.413 },
] as const;

function box(row: number, col: number) {
  return {
    left: `${COLS[col].left}%`,
    top: `${ROWS[row].top}%`,
    width: `${COLS[col].width}%`,
    height: `${ROWS[row].height}%`,
  };
}

export const BOARD_PANELS: BoardPanel[] = [
  {
    number: '01',
    shortLabel: 'Hero',
    title: 'Hero ambient card',
    description:
      'The opaque squircle sits at about 48% canvas width over curved matcha-cream bands.',
    box: box(0, 0),
  },
  {
    number: '02',
    shortLabel: 'Grid',
    title: 'Construction and safe-zone grid',
    description:
      'Continuous curvature guides, center axes, and an 8 to 15% safety margin keep facial features clear.',
    box: box(0, 1),
  },
  {
    number: '03',
    shortLabel: 'iOS Dock',
    title: 'iOS home screen dock context',
    description:
      'The icon sits beside muted neutral neighbors to check dock contrast.',
    box: box(0, 2),
  },
  {
    number: '04',
    shortLabel: 'Light/Dark',
    title: 'Light and dark states',
    description:
      'Cream and deep nori tiles keep the same silhouette, proportions, and blush mark.',
    box: box(1, 0),
  },
  {
    number: '05',
    shortLabel: 'Palette',
    title: 'Color swatch system',
    description:
      'Four locked hex values set the foundation, subject, accent, and background colors.',
    box: box(1, 1),
  },
  {
    number: '06',
    shortLabel: 'Tinted',
    title: 'Tinted and monochrome iOS state',
    description:
      'The monochrome iOS pass keeps the eyes, smile, and nori wrap distinct.',
    box: box(1, 2),
  },
  {
    number: '07',
    shortLabel: 'Scale Strip',
    title: 'Multi-scale survival strip',
    description:
      'Side-by-side 180px, 60px, and 32px renders check silhouette legibility as small highlights drop out.',
    box: box(2, 0),
  },
  {
    number: '08',
    shortLabel: 'Ambience',
    title: 'Extended ambient background',
    description:
      'The cropped graphic backdrop fits store banners, launch headers, and social cards.',
    box: box(2, 1),
  },
  {
    number: '09',
    shortLabel: 'Badge UI',
    title: 'App-row notification detail',
    description:
      'An iOS notification pill places the icon inside app chrome.',
    box: box(2, 2),
  },
];
