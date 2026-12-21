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
const screenshotDir = path.join(rootDir, 'docs', 'screenshots', 'studies');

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
const studies = [
  { id: 'study-01', route: '/studies/01/' },
  { id: 'study-02', route: '/studies/02/' },
  { id: 'study-03', route: '/studies/03/' },
  { id: 'study-04', route: '/studies/04/' },
  { id: 'study-05', route: '/studies/05/' },
  { id: 'study-06', route: '/studies/06/' },
];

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

let failures = 0;
const results = [];

for (const study of studies) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('pageerror', (err) => consoleErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  await page.goto(`${baseUrl}${study.route}`, { waitUntil: 'networkidle' });
  await waitForAssets(page);

  // Desktop 1440x900 screenshot + selector preview
  const desktopPath = path.join(screenshotDir, `${study.id}-desktop.png`);
  await page.screenshot({ path: desktopPath, fullPage: true });
  const previewPath = path.join(previewDir, `${study.id}-desktop.png`);
  await page.screenshot({ path: previewPath, fullPage: false });
  fs.copyFileSync(previewPath, path.join(distPreviewDir, `${study.id}-desktop.png`));

  // Mobile 390x844 screenshot
  await page.setViewportSize({ width: 390, height: 844 });
  await waitForAssets(page);
  await page.screenshot({
    path: path.join(screenshotDir, `${study.id}-mobile.png`),
    fullPage: true,
  });

  // Audit all 6 viewports
  const viewportChecks = {};
  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    viewportChecks[width] = metrics;
    if (metrics.overflow) failures++;
  }

  const brokenImages = await page.evaluate(() =>
    Array.from(document.querySelectorAll('img'))
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src'))
  );

  if (brokenImages.length > 0 || consoleErrors.length > 0) failures++;
  results.push({ route: study.route, brokenImages, consoleErrors, viewportChecks });
  await context.close();
}

// Updated selector screenshot
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await waitForAssets(page);
  await page.screenshot({
    path: path.join(rootDir, 'docs', 'screenshots', 'selector-desktop.png'),
    fullPage: false,
  });
  await context.close();
}

await browser.close();
server.close();

console.log(JSON.stringify({ failures, results }, null, 2));
if (failures > 0) process.exit(1);
