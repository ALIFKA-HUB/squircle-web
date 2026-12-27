import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function parseSourceDir() {
  const args = process.argv.slice(2);
  const flagIdx = args.indexOf('--source');
  if (flagIdx !== -1 && args[flagIdx + 1]) {
    return path.resolve(args[flagIdx + 1]);
  }
  const inlineFlag = args.find((a) => a.startsWith('--source='));
  if (inlineFlag) {
    return path.resolve(inlineFlag.slice('--source='.length));
  }
  if (process.env.SQUIRCLE_SOURCE_DIR) {
    return path.resolve(process.env.SQUIRCLE_SOURCE_DIR);
  }
  return path.resolve(rootDir, '../squircle/showcase');
}

function createSuperellipseMaskSvg(size, exponent = 4.6, steps = 256) {
  const half = size / 2;
  const r = half - 0.5;
  const points = [];
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const x = half + Math.sign(cos) * Math.pow(Math.abs(cos), 2 / exponent) * r;
    const y = half + Math.sign(sin) * Math.pow(Math.abs(sin), 2 / exponent) * r;
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return Buffer.from(
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><polygon points="${points.join(' ')}" fill="#ffffff"/></svg>`
  );
}

function createLabelSvg(width, height, text) {
  return Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <text x="${width / 2}" y="${height - 8}" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="13" fill="#F4F3EE">${text}</text>
    </svg>`
  );
}

async function ensureCleanDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function run() {
  const sourceDir = parseSourceDir();
  const iconsDir = path.join(sourceDir, 'icons');
  const boardPath = path.join(sourceDir, 'boards', '01-nori-board-3x3.png');
  const cropConfigPath = path.join(__dirname, 'crop-config.json');

  const outAmbient = path.join(rootDir, 'public', 'assets', 'ambient');
  const outBare = path.join(rootDir, 'public', 'assets', 'bare');
  const outBoards = path.join(rootDir, 'public', 'assets', 'boards');
  const publicDir = path.join(rootDir, 'public');
  const cacheDir = path.join(rootDir, '.cache');

  await Promise.all([
    ensureCleanDir(outAmbient),
    ensureCleanDir(outBare),
    ensureCleanDir(outBoards),
    ensureCleanDir(publicDir),
    ensureCleanDir(cacheDir),
  ]);

  const cropConfig = JSON.parse(await fs.readFile(cropConfigPath, 'utf8'));
  const exponent = cropConfig.superellipseExponent ?? 4.6;

  const iconFiles = (await fs.readdir(iconsDir))
    .filter((f) => f.endsWith('.png'))
    .sort();

  if (iconFiles.length !== 20) {
    throw new Error(`Expected 20 source PNG icons in ${iconsDir}, found ${iconFiles.length}`);
  }

  const maskCache = new Map();
  const getMask = (size) => {
    if (!maskCache.has(size)) {
      maskCache.set(size, createSuperellipseMaskSvg(size, exponent));
    }
    return maskCache.get(size);
  };

  console.log(`Source directory: ${sourceDir}`);
  console.log(`Processing ${iconFiles.length} icons (exponent=${exponent})...`);

  const contactTiles = [];
  let totalAmbientBytes = 0;
  let totalBareBytes = 0;

  for (const file of iconFiles) {
    const slug = path.basename(file, '.png');
    const srcPath = path.join(iconsDir, file);
    const crop = cropConfig.overrides?.[slug] ?? cropConfig.default;

    // 1. Ambient Hero Cards (512w & 256w, withoutEnlargement)
    for (const width of [512, 256]) {
      const avifPath = path.join(outAmbient, `${slug}-${width}.avif`);
      const webpPath = path.join(outAmbient, `${slug}-${width}.webp`);

      const [avifInfo, webpInfo] = await Promise.all([
        sharp(srcPath)
          .resize(width, width, { fit: 'cover', withoutEnlargement: true })
          .avif({ quality: 62, effort: 4 })
          .toFile(avifPath),
        sharp(srcPath)
          .resize(width, width, { fit: 'cover', withoutEnlargement: true })
          .webp({ quality: 84, effort: 4 })
          .toFile(webpPath),
      ]);
      totalAmbientBytes += avifInfo.size + webpInfo.size;
    }

    // 2. Bare Squircle Cutouts (512w, 360w, 180w with continuous superellipse alpha mask)
    const croppedBuf = await sharp(srcPath)
      .extract({
        left: Math.round(crop.left),
        top: Math.round(crop.top),
        width: Math.round(crop.size),
        height: Math.round(crop.size),
      })
      .ensureAlpha()
      .toBuffer();

    for (const size of [512, 360, 180]) {
      const maskBuf = await sharp(getMask(size)).resize(size, size).ensureAlpha().toBuffer();
      const maskedPng = await sharp(croppedBuf)
        .resize(size, size, { fit: 'fill', kernel: sharp.kernel.lanczos3 })
        .composite([{ input: maskBuf, blend: 'dest-in' }])
        .png()
        .toBuffer();

      const avifPath = path.join(outBare, `${slug}-${size}.avif`);
      const webpPath = path.join(outBare, `${slug}-${size}.webp`);
      const [avifInfo, webpInfo] = await Promise.all([
        sharp(maskedPng).avif({ quality: 68, effort: 4 }).toFile(avifPath),
        sharp(maskedPng).webp({ quality: 88, alphaQuality: 95, effort: 4 }).toFile(webpPath),
      ]);
      totalBareBytes += avifInfo.size + webpInfo.size;

      if (size === 180) {
        contactTiles.push({ slug, buf: maskedPng });
      }

      if (slug === '01-nori' && size === 180) {
        await sharp(maskedPng).toFile(path.join(publicDir, 'apple-touch-icon.png'));
        await sharp(maskedPng).resize(64, 64).toFile(path.join(publicDir, 'favicon.png'));
        await sharp(maskedPng).resize(32, 32).toFile(path.join(publicDir, 'favicon-32x32.png'));
      }
    }
  }

  // 3. 3x3 Board (1448x1086 native -> emit ONLY 1448w & 960w, withoutEnlargement: true)
  const outBoardPanels = path.join(outBoards, 'panels');
  await ensureCleanDir(outBoardPanels);

  let totalBoardBytes = 0;
  for (const width of [1448, 960]) {
    const avifPath = path.join(outBoards, `01-nori-board-3x3-${width}.avif`);
    const webpPath = path.join(outBoards, `01-nori-board-3x3-${width}.webp`);
    const [avifInfo, webpInfo] = await Promise.all([
      sharp(boardPath)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 68, effort: 4 })
        .toFile(avifPath),
      sharp(boardPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 86, effort: 4 })
        .toFile(webpPath),
    ]);
    totalBoardBytes += avifInfo.size + webpInfo.size;
  }

  // 3b. Slice individual 01-09 crisp 4:3 panels directly from master 1448x1086 board
  const boardMeta = await sharp(boardPath).metadata();
  const bw = boardMeta.width ?? 1448;
  const bh = boardMeta.height ?? 1086;
  const panelCols = [
    { left: 0.00552, width: 0.32666 },
    { left: 0.33702, width: 0.32528 },
    { left: 0.66782, width: 0.32597 },
  ];
  const panelRows = [
    { top: 0.00737, height: 0.32505 },
    { top: 0.33794, height: 0.32228 },
    { top: 0.66667, height: 0.32413 },
  ];

  let panelIdx = 1;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const num = String(panelIdx).padStart(2, '0');
      // Trim 2px inward from dark charcoal gutter seams for clean edge-to-edge card presentation
      const extractRect = {
        left: Math.round(panelCols[c].left * bw) + 2,
        top: Math.round(panelRows[r].top * bh) + 2,
        width: Math.round(panelCols[c].width * bw) - 4,
        height: Math.round(panelRows[r].height * bh) - 4,
      };
      const cropBuf = await sharp(boardPath).extract(extractRect).png().toBuffer();
      const [avifInfo, webpInfo] = await Promise.all([
        sharp(cropBuf).avif({ quality: 72, effort: 4 }).toFile(path.join(outBoardPanels, `${num}.avif`)),
        sharp(cropBuf).webp({ quality: 88, effort: 4 }).toFile(path.join(outBoardPanels, `${num}.webp`)),
      ]);
      totalBoardBytes += avifInfo.size + webpInfo.size;
      panelIdx++;
    }
  }

  // 4. Contact Sheet QA (5x4 grid, split #0B0B0D / #26262B background per cell to catch edge bleed)
  const cols = 5;
  const rows = 4;
  const cellW = 220;
  const cellH = 236;
  const pad = 16;
  const sheetW = cols * cellW + (cols + 1) * pad;
  const sheetH = rows * cellH + (rows + 1) * pad;

  const composites = [];
  for (let i = 0; i < contactTiles.length; i++) {
    const { slug, buf } = contactTiles[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = pad + col * (cellW + pad);
    const y = pad + row * (cellH + pad);

    // Split background box: left half #0B0B0D, right half #2E2E35 to expose both dark & light edge bleed
    const bgSvg = Buffer.from(
      `<svg width="${cellW}" height="${cellH}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="${cellW / 2}" height="${cellH}" rx="12" fill="#0B0B0D"/>
        <rect x="${cellW / 2}" y="0" width="${cellW / 2}" height="${cellH}" rx="0" fill="#2E2E35"/>
        <rect x="0" y="${cellH - 28}" width="${cellW}" height="28" fill="#121215"/>
        <rect x="0.5" y="0.5" width="${cellW - 1}" height="${cellH - 1}" fill="none" stroke="rgba(255,255,255,0.12)"/>
      </svg>`
    );
    const cellBg = await sharp(bgSvg).png().toBuffer();
    const labelBuf = await sharp(createLabelSvg(cellW, 28, slug)).png().toBuffer();
    composites.push({ input: cellBg, left: x, top: y });
    composites.push({ input: buf, left: x + Math.round((cellW - 180) / 2), top: y + 14 });
    composites.push({ input: labelBuf, left: x, top: y + cellH - 28 });
  }

  const sheetPath = path.join(cacheDir, 'bare-contact-sheet.png');
  await sharp({
    create: {
      width: sheetW,
      height: sheetH,
      channels: 4,
      background: { r: 11, g: 11, b: 13, alpha: 1 },
    },
  })
    .composite(composites)
    .png()
    .toFile(sheetPath);

  console.log(`Done!`);
  console.log(`  Ambient assets: ${(totalAmbientBytes / 1024).toFixed(1)} KB`);
  console.log(`  Bare assets:    ${(totalBareBytes / 1024).toFixed(1)} KB`);
  console.log(`  Board assets:   ${(totalBoardBytes / 1024).toFixed(1)} KB`);
  console.log(`  Contact sheet:  ${sheetPath}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
