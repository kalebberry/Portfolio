import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('../.test-tools/node_modules/@playwright/test');

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const previewDir = path.join(rootDir, 'public', 'images', 'previews');
const distPreviewDir = path.join(distDir, 'images', 'previews');
const screenshotDir = path.join(rootDir, 'docs', 'screenshots');

fs.mkdirSync(previewDir, { recursive: true });
fs.mkdirSync(distPreviewDir, { recursive: true });
fs.mkdirSync(screenshotDir, { recursive: true });

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

const browser = await chromium.launch();
const viewports = [320, 390, 768, 1024, 1440, 1920];
const concepts = [
  { id: 'editorial', route: '/editorial/' },
  { id: 'atmospheric', route: '/atmospheric/' },
  { id: 'artbook', route: '/artbook/' },
  { id: 'editorial-monograph', route: '/editorial-monograph/' },
  { id: 'editorial-fieldguide', route: '/editorial-fieldguide/' },
  { id: 'editorial-tactical', route: '/editorial-tactical/' },
];

const results = [];
let failures = 0;

async function waitForAssets(page) {
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map(async (img) => {
        if (!img.complete) {
          await new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });
        }
        if (img.decode) {
          try { await img.decode(); } catch {}
        }
      })
    );
  });
}

// 1. Capture desktop previews + full-page desktop & mobile screenshots for all 3 concepts
for (const concept of concepts) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}${concept.route}`, { waitUntil: 'networkidle' });
  await waitForAssets(page);

  // Desktop viewport preview for selector page
  const previewPath = path.join(previewDir, `${concept.id}-desktop.png`);
  await page.screenshot({ path: previewPath, fullPage: false });
  fs.copyFileSync(previewPath, path.join(distPreviewDir, `${concept.id}-desktop.png`));

  // Full-page desktop screenshot (1440px)
  await page.screenshot({
    path: path.join(screenshotDir, `${concept.id}-desktop-full.png`),
    fullPage: true,
  });

  // Full-page mobile screenshot (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await waitForAssets(page);
  await page.screenshot({
    path: path.join(screenshotDir, `${concept.id}-mobile-full.png`),
    fullPage: true,
  });

  await context.close();
}

// 2. Capture selector page screenshot (now that preview images exist)
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await waitForAssets(page);
  await page.screenshot({
    path: path.join(screenshotDir, 'selector-desktop.png'),
    fullPage: true,
  });
  await context.close();
}

// 3. Audit all 4 routes across all 6 viewports
const allRoutes = [
  '/',
  '/editorial/',
  '/atmospheric/',
  '/artbook/',
  '/editorial-monograph/',
  '/editorial-fieldguide/',
  '/editorial-tactical/',
];
for (const route of allRoutes) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('pageerror', (err) => consoleErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
  await waitForAssets(page);

  const scriptCount = await page.locator('script').count();
  const brokenImages = await page.evaluate(() =>
    Array.from(document.querySelectorAll('img'))
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src'))
  );

  const viewportChecks = {};
  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    }));
    viewportChecks[width] = metrics;
    if (metrics.overflow) failures++;
  }

  // Test reduced motion & focus-visible
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const reducedMotionScroll = await page.evaluate(
    () => window.getComputedStyle(document.documentElement).scrollBehavior
  );

  if (brokenImages.length > 0 || consoleErrors.length > 0 || scriptCount > 0) {
    failures++;
  }

  results.push({
    route,
    scriptCount,
    brokenImages,
    consoleErrors,
    reducedMotionScroll,
    viewportChecks,
  });

  await context.close();
}

await browser.close();
server.close();

console.log(JSON.stringify({ failures, results }, null, 2));
if (failures > 0) {
  process.exit(1);
}
