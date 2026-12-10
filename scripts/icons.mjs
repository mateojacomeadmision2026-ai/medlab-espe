// Genera los iconos PNG de la PWA a partir de public/icons/icon.svg usando Chromium (Playwright).
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { readFileSync } from 'node:fs';
const svg = readFileSync(new URL('../public/icons/icon.svg', import.meta.url), 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();
const make = async (size, file, pad = 0, bg = 'transparent') => {
  await page.setViewportSize({ width: size, height: size });
  const inner = size - pad * 2;
  await page.setContent(`<html><body style="margin:0;background:${bg};display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px">
    <div style="width:${inner}px;height:${inner}px">${svg.replace('<svg ', `<svg width="${inner}" height="${inner}" `)}</div></body></html>`);
  await page.screenshot({ path: new URL(`../public/icons/${file}`, import.meta.url).pathname, omitBackground: bg === 'transparent' });
};
await make(192, 'icon-192.png');
await make(512, 'icon-512.png');
await make(512, 'icon-512-maskable.png', 56, '#0a6cff');
await make(180, 'apple-touch-icon.png', 0, '#0a6cff');
await browser.close();
console.log('iconos generados');
