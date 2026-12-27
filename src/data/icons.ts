export type IconSpectrum = 'mascot' | 'optical' | 'tech';

export interface SquircleIcon {
  id: number;
  slug: string;
  name: string;
  spectrum: IconSpectrum;
  spectrumLabel: string;
  descriptor: string;
  edgeTint: string;
}

export interface HeroOrbitItem {
  slug: string;
  side: 'left' | 'right';
  positionClass: string;
  sizeClass: string;
  pixelSize: number;
  rotate: number;
  parallaxX: number;
  parallaxY: number;
  hideBelowXl?: boolean;
  priority?: boolean;
}

export const SPECTRUM_FILTERS: Array<{ id: 'all' | IconSpectrum; label: string; count: number }> = [
  { id: 'all', label: 'All', count: 20 },
  { id: 'mascot', label: 'Playful Mascot', count: 8 },
  { id: 'optical', label: 'Soft Optical', count: 6 },
  { id: 'tech', label: 'Tech Geometric', count: 6 },
];

export const ICONS: SquircleIcon[] = [
  { id: 1, slug: '01-nori', name: 'Nori', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Habit pet', edgeTint: '#C9D8B6' },
  { id: 2, slug: '02-milo', name: 'Milo', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Sleep tracker', edgeTint: '#7A8CE8' },
  { id: 3, slug: '03-zest', name: 'Zest', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Energy timer', edgeTint: '#F59E42' },
  { id: 4, slug: '04-bloop', name: 'Bloop', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Hydration log', edgeTint: '#4CD4E0' },
  { id: 5, slug: '05-crumb', name: 'Crumb', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Recipe keeper', edgeTint: '#D99B52' },
  { id: 6, slug: '06-pip', name: 'Pip', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Daily check-in', edgeTint: '#5FA87D' },
  { id: 7, slug: '07-kibo', name: 'Kibo', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Study buddy', edgeTint: '#E6C27A' },
  { id: 8, slug: '08-soot', name: 'Soot', spectrum: 'mascot', spectrumLabel: 'Playful Mascot', descriptor: 'Lo-fi player', edgeTint: '#E87A82' },
  { id: 9, slug: '09-lumen', name: 'Lumen', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Soundscape', edgeTint: '#7EA8FF' },
  { id: 10, slug: '10-vela', name: 'Vela', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Sky & weather', edgeTint: '#69A9F5' },
  { id: 11, slug: '11-chime', name: 'Chime', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Gentle reminders', edgeTint: '#E5A94C' },
  { id: 12, slug: '12-prism', name: 'Prism', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Color studio', edgeTint: '#E8769C' },
  { id: 13, slug: '13-drift', name: 'Drift', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Breathwork', edgeTint: '#5ED8C9' },
  { id: 14, slug: '14-echo', name: 'Echo', spectrum: 'optical', spectrumLabel: 'Soft Optical', descriptor: 'Voice memos', edgeTint: '#9894E8' },
  { id: 15, slug: '15-pulse', name: 'Pulse', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Telemetry signal', edgeTint: '#3BE0CF' },
  { id: 16, slug: '16-lockdiff', name: 'Lockdiff', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Diff & security', edgeTint: '#F2A43B' },
  { id: 17, slug: '17-nodegrid', name: 'Nodegrid', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Workflow graph', edgeTint: '#52D9A8' },
  { id: 18, slug: '18-warp', name: 'Warp', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'File transfer', edgeTint: '#4E82FF' },
  { id: 19, slug: '19-trace', name: 'Trace', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'API debugger', edgeTint: '#F25C78' },
  { id: 20, slug: '20-vaulta', name: 'Vaulta', spectrum: 'tech', spectrumLabel: 'Tech Geometric', descriptor: 'Secret vault', edgeTint: '#5B8BFF' },
];

export const ICON_BY_SLUG: Record<string, SquircleIcon> = Object.fromEntries(
  ICONS.map((icon) => [icon.slug, icon])
);

// Protected center corridor orbit layout (1024px-1279px shows 4 inner icons; >=1280px shows all 6)
export const HERO_ORBIT_ICONS: HeroOrbitItem[] = [
  {
    slug: '01-nori',
    side: 'left',
    positionClass: 'left-[3%] top-[10%] xl:left-[5%] xl:top-[8%]',
    sizeClass: 'h-[108px] w-[108px] xl:h-[136px] xl:w-[136px]',
    pixelSize: 136,
    rotate: -9,
    parallaxX: 14,
    parallaxY: 12,
    priority: true,
  },
  {
    slug: '04-bloop',
    side: 'left',
    positionClass: 'left-[1.5%] top-[44%] xl:left-[2%] xl:top-[43%]',
    sizeClass: 'h-[96px] w-[96px] xl:h-[112px] xl:w-[112px]',
    pixelSize: 112,
    rotate: 8,
    parallaxX: 9,
    parallaxY: 10,
    hideBelowXl: true,
  },
  {
    slug: '09-lumen',
    side: 'left',
    positionClass: 'left-[4%] bottom-[7%] xl:left-[7%] xl:bottom-[6%]',
    sizeClass: 'h-[104px] w-[104px] xl:h-[128px] xl:w-[128px]',
    pixelSize: 128,
    rotate: -6,
    parallaxX: 16,
    parallaxY: 14,
    priority: true,
  },
  {
    slug: '15-pulse',
    side: 'right',
    positionClass: 'right-[3%] top-[9%] xl:right-[5%] xl:top-[8%]',
    sizeClass: 'h-[108px] w-[108px] xl:h-[132px] xl:w-[132px]',
    pixelSize: 132,
    rotate: 9,
    parallaxX: 15,
    parallaxY: 12,
    priority: true,
  },
  {
    slug: '18-warp',
    side: 'right',
    positionClass: 'right-[1.5%] top-[44%] xl:right-[2%] xl:top-[43%]',
    sizeClass: 'h-[96px] w-[96px] xl:h-[112px] xl:w-[112px]',
    pixelSize: 112,
    rotate: -8,
    parallaxX: 8,
    parallaxY: 10,
    hideBelowXl: true,
  },
  {
    slug: '12-prism',
    side: 'right',
    positionClass: 'right-[4%] bottom-[7%] xl:right-[7%] xl:bottom-[6%]',
    sizeClass: 'h-[104px] w-[104px] xl:h-[128px] xl:w-[128px]',
    pixelSize: 128,
    rotate: 7,
    parallaxX: 16,
    parallaxY: 14,
  },
];

export const HERO_MOBILE_ARC: [string, string, string] = [
  '09-lumen',
  '01-nori',
  '15-pulse',
];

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
