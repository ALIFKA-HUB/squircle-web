export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'requirements',
    question: 'What do I need to run /squircle?',
    answer:
      'Any coding or design agent that supports Agent Skills (installed via npx skills add) and has a raster image-generation tool. If your runtime cannot generate images, Squircle still completes discovery and returns the locked direction plus the complete raster prompt to paste anywhere.',
  },
  {
    id: 'raster-only',
    question: 'Why raster image generation instead of SVG code?',
    answer:
      'Smooth matte-satin elevation, optical refraction, and diffused studio lighting render more reliably with modern raster image generators than hand-coded vector paths. Squircle stays focused on raster artwork and skips SVG code, Xcode .appiconset packaging, and favicon scripts.',
  },
  {
    id: 'flat-2d',
    question: 'Can I generate flat 2D icons instead of Soft Tactile Studio?',
    answer:
      'Yes. Soft Tactile Studio is the default across Playful Mascot, Soft Optical, and Tech Geometric icons, and Pure Flat 2D Graphic is offered explicitly during Branch 3 discovery or whenever you request it upfront.',
  },
  {
    id: 'board-upgrade',
    question: 'How does the instant 3×3 board upgrade work?',
    answer:
      'Once you approve a Single Hero Card, ask to upgrade it to a 2×2, 2×3, or 3×3 Icon-System Board. Squircle skips discovery, anchors the approved hero image across every icon-bearing panel, and builds matching light, dark, tinted, dock, and 32px scale views.',
  },
  {
    id: 'references',
    question: 'How does Squircle handle visual reference images?',
    answer:
      'Attach any reference and pick a similarity dial (30%, 50%, 70% default, or 85%). Squircle translates lighting softness and color restraint while enforcing at least three structural differences and blocking exact faces, watermarks, or proprietary silhouettes.',
  },
  {
    id: 'license',
    question: 'What is the license?',
    answer:
      'The skill itself is MIT licensed and free to modify or share. Usage rights for generated raster artwork depend on your chosen image provider terms and any reference images you supply.',
  },
];
