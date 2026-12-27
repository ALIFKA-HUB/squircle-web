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
  role: string;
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
    label: '2×2 Compact Board',
    ratio: '1:1',
    panels: '4 panels',
    summary: 'Hero card, dark or tinted state, home-screen dock preview, and palette geometry callout.',
  },
  {
    id: '2x3',
    label: '2×3 Landscape Board',
    ratio: '3:2',
    panels: '6 panels',
    summary: 'Hero card plus matched light, dark, and tinted states alongside dock preview and palette callout.',
  },
  {
    id: '3x3',
    label: '3×3 Full Icon-System Board',
    ratio: '4:3',
    panels: '9 panels',
    summary: 'Complete studio presentation adding construction grid, 180/60/32px survival strip, ambient world, and badge UI.',
  },
];

export const NORI_SWATCHES: PaletteSwatch[] = [
  { name: 'Cream', role: 'Foundation', hex: '#FAF6EE' },
  { name: 'Nori', role: 'Subject', hex: '#1E2421' },
  { name: 'Blush', role: 'Accent', hex: '#F48B82' },
  { name: 'Matcha', role: 'Ambient', hex: '#C9D8B6' },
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
    title: 'Hero Ambient Card',
    description:
      'Centered opaque squircle at roughly 48% canvas width floating over curved matcha-cream tonal bands.',
    box: box(0, 0),
  },
  {
    number: '02',
    shortLabel: 'Grid',
    title: 'Construction & Safe-Zone Grid',
    description:
      'Continuous curvature guides, center axes, and the 8 to 15% inner safety margin keeping facial features clear.',
    box: box(0, 1),
  },
  {
    number: '03',
    shortLabel: 'iOS Dock',
    title: 'iOS Home Screen / Dock Context',
    description:
      'Real-world dock contrast check placed alongside subdued neutral neighboring squircles.',
    box: box(0, 2),
  },
  {
    number: '04',
    shortLabel: 'Light/Dark',
    title: 'Light & Dark States',
    description:
      'Side-by-side cream and deep nori tiles preserving identical silhouette, proportions, and blush hook.',
    box: box(1, 0),
  },
  {
    number: '05',
    shortLabel: 'Palette',
    title: 'Color Swatch System',
    description:
      'Four locked color roles mapping foundation, subject, accent, and ambient background hues.',
    box: box(1, 1),
  },
  {
    number: '06',
    shortLabel: 'Tinted',
    title: 'Tinted & Monochrome iOS State',
    description:
      'Value-locked monochrome adaptation confirming eyes, smile, and nori wrap stay distinct.',
    box: box(1, 2),
  },
  {
    number: '07',
    shortLabel: 'Scale Strip',
    title: 'Multi-Scale Survival Strip',
    description:
      'Direct 180px, 60px, and 32px comparison verifying silhouette clarity as micro-highlights drop away.',
    box: box(2, 0),
  },
  {
    number: '08',
    shortLabel: 'Ambience',
    title: 'Extended Ambient World',
    description:
      'Cropped graphic background texture ready for store graphics, launch headers, or social cards.',
    box: box(2, 1),
  },
  {
    number: '09',
    shortLabel: 'Badge UI',
    title: 'App-Row & Notification Detail',
    description:
      'Icon-native notification pill proving real UI integration without corporate deck filler.',
    box: box(2, 2),
  },
];
