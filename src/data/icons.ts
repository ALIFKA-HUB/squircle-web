export type IconSpectrum = 'mascot' | 'optical' | 'tech';

export interface SquircleIcon {
  slug: string;
  name: string;
  spectrum: IconSpectrum;
  spectrumLabel: string;
  descriptor: string;
}

export const SPECTRUM_FILTERS: Array<{
  id: 'all' | IconSpectrum;
  label: string;
  shortLabel: string;
  count: number;
}> = [
  { id: 'all', label: 'All', shortLabel: 'All', count: 20 },
  { id: 'mascot', label: 'Playful Mascot', shortLabel: 'Mascot', count: 8 },
  { id: 'optical', label: 'Soft Optical', shortLabel: 'Optical', count: 6 },
  { id: 'tech', label: 'Tech Geometric', shortLabel: 'Tech', count: 6 },
];

export const ICONS: SquircleIcon[] = [
  { slug: '01-nori', name: 'Nori', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Habit pet' },
  { slug: '02-milo', name: 'Milo', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Sleep tracker' },
  { slug: '03-zest', name: 'Zest', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Energy timer' },
  { slug: '04-bloop', name: 'Bloop', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Hydration log' },
  { slug: '05-crumb', name: 'Crumb', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Recipe keeper' },
  { slug: '06-pip', name: 'Pip', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Daily check-in' },
  { slug: '07-kibo', name: 'Kibo', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Study buddy' },
  { slug: '08-soot', name: 'Soot', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Lo-fi player' },
  { slug: '09-lumen', name: 'Lumen', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Soundscape' },
  { slug: '10-vela', name: 'Vela', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Sky & weather' },
  { slug: '11-chime', name: 'Chime', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Gentle reminders' },
  { slug: '12-prism', name: 'Prism', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Color studio' },
  { slug: '13-drift', name: 'Drift', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Breathwork' },
  { slug: '14-echo', name: 'Echo', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Voice memos' },
  { slug: '15-pulse', name: 'Pulse', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Telemetry signal' },
  { slug: '16-lockdiff', name: 'Lockdiff', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Diff & security' },
  { slug: '17-nodegrid', name: 'Nodegrid', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Workflow graph' },
  { slug: '18-warp', name: 'Warp', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'File transfer' },
  { slug: '19-trace', name: 'Trace', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'API debugger' },
  { slug: '20-vaulta', name: 'Vaulta', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Secret vault' },
];

export const ICON_BY_SLUG: Record<string, SquircleIcon> = Object.fromEntries(
  ICONS.map((icon) => [icon.slug, icon])
);

export function getIconSources(slug: string, variant: 'ambient' | 'bare') {
  if (variant === 'ambient') {
    return {
      avifSrcSet: `/assets/ambient/${slug}-256.avif 256w, /assets/ambient/${slug}-512.avif 512w`,
      webpSrcSet: `/assets/ambient/${slug}-256.webp 256w, /assets/ambient/${slug}-512.webp 512w`,
      fallback: `/assets/ambient/${slug}-512.webp`,
    };
  }
  return {
    avifSrcSet: `/assets/bare/${slug}-180.avif 180w, /assets/bare/${slug}-360.avif 360w, /assets/bare/${slug}-512.avif 512w`,
    webpSrcSet: `/assets/bare/${slug}-180.webp 180w, /assets/bare/${slug}-360.webp 360w, /assets/bare/${slug}-512.webp 512w`,
    fallback: `/assets/bare/${slug}-512.webp`,
  };
}
