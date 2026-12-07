/**
 * Gera public/og-image.png (1200x630) a partir de scripts/og-image.html.
 *
 * Uso (precisa do Google Chrome instalado):
 *   npm run og
 * Se o Chrome estiver em outro lugar, defina CHROME_PATH.
 */
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const chrome =
  process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const browser = await puppeteer.launch({
  executablePath: chrome,
  args: ['--allow-file-access-from-files'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(raiz, 'scripts/og-image.html')).href, {
    waitUntil: 'networkidle0',
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(raiz, 'public/og-image.png') });
} finally {
  // Fecha o Chrome mesmo se algo der errado, para não deixar processo aberto
  await browser.close();
}
console.log('public/og-image.png gerado.');
