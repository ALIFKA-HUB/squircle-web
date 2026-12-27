import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  return candidates;
}

async function resolveChromePath() {
  for (const candidate of findChrome()) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // keep trying
    }
  }
  throw new Error('Could not find Chrome/Edge executable for OG image capture.');
}

async function toDataUrl(filePath, mime) {
  const data = await fs.readFile(filePath);
  return `data:${mime};base64,${data.toString('base64')}`;
}

async function run() {
  const executablePath = await resolveChromePath();
  const geistSans = await toDataUrl(
    path.join(rootDir, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'),
    'font/woff2'
  );
  const geistMono = await toDataUrl(
    path.join(rootDir, 'node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2'),
    'font/woff2'
  );

  const lumenSrc = await toDataUrl(path.join(rootDir, 'public/assets/bare/09-lumen-512.webp'), 'image/webp');
  const noriSrc = await toDataUrl(path.join(rootDir, 'public/assets/bare/01-nori-512.webp'), 'image/webp');
  const pulseSrc = await toDataUrl(path.join(rootDir, 'public/assets/bare/15-pulse-512.webp'), 'image/webp');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  @font-face {
    font-family: "GeistOG";
    src: url("${geistSans}") format("woff2");
    font-weight: 100 900;
    font-style: normal;
  }
  @font-face {
    font-family: "GeistMonoOG";
    src: url("${geistMono}") format("woff2");
    font-weight: 100 900;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #0B0B0D;
    color: #F4F3EE;
    font-family: "GeistOG", sans-serif;
    display: flex;
    align-items: stretch;
    padding: 36px;
    overflow: hidden;
  }
  .frame {
    width: 100%;
    height: 100%;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 20px;
    background: #0F0F12;
    display: grid;
    grid-template-columns: 1.12fr 0.88fr;
    align-items: center;
    padding: 52px 52px 52px 60px;
    position: relative;
    overflow: hidden;
  }
  .left {
    display: flex;
    flex-direction: column;
    gap: 28px;
    z-index: 2;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #F4F3EE;
  }
  .brand img {
    width: 30px;
    height: 30px;
  }
  h1 {
    font-size: 54px;
    line-height: 1.05;
    font-weight: 600;
    letter-spacing: -0.04em;
    color: #F4F3EE;
  }
  .sub {
    font-size: 20px;
    line-height: 1.45;
    color: #8E8E93;
    max-width: 460px;
  }
  .cmd {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    padding: 13px 18px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.1);
    background: #141418;
    font-family: "GeistMonoOG", monospace;
    font-size: 16px;
    color: #F4F3EE;
  }
  .cmd span.sig {
    color: #D9F99D;
  }
  .meta {
    font-family: "GeistMonoOG", monospace;
    font-size: 13px;
    color: #82828A;
    letter-spacing: 0.02em;
  }
  .right {
    position: relative;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .stage {
    position: relative;
    width: 444px;
    height: 360px;
    border-radius: 20px;
    background: #121215;
    border: 1px solid rgba(255,255,255,0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .stage::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 20px;
    background: radial-gradient(circle at 50% 0%, rgba(201,216,182,0.11), transparent 55%);
    pointer-events: none;
  }
  .icon {
    position: absolute;
    filter: drop-shadow(0 20px 28px rgba(0,0,0,0.45));
  }
  .left-icon {
    width: 156px;
    height: 156px;
    transform: translate(-118px, 14px) rotate(-10deg);
    z-index: 1;
  }
  .right-icon {
    width: 156px;
    height: 156px;
    transform: translate(118px, 14px) rotate(10deg);
    z-index: 1;
  }
  .center-icon {
    width: 204px;
    height: 204px;
    transform: translate(0, -4px);
    z-index: 3;
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="left">
      <div class="brand">
        <img src="${noriSrc}" alt="" />
        <span>squircle</span>
      </div>
      <h1>Studio app icons<br/>from one agent skill.</h1>
      <p class="sub">Soft Tactile Studio icons, multiscale critique, and full 3×3 icon-system boards.</p>
      <div class="cmd"><span class="sig">$</span><span>npx skills add ALIFKA-HUB/squircle@squircle -g</span></div>
      <div class="meta">Free / MIT License / Pure Image-Gen / ALIFKA-HUB/squircle</div>
    </div>
    <div class="right">
      <div class="stage">
        <img class="icon left-icon" src="${lumenSrc}" alt="" />
        <img class="icon right-icon" src="${pulseSrc}" alt="" />
        <img class="icon center-icon" src="${noriSrc}" alt="" />
      </div>
    </div>
  </div>
</body>
</html>`;

  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    const outPath = path.join(rootDir, 'public', 'og-image.png');
    await page.screenshot({ path: outPath, type: 'png' });
    const loadedFonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
    console.log(`Generated ${outPath} (loaded fonts: ${[...new Set(loadedFonts)].join(', ')})`);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
