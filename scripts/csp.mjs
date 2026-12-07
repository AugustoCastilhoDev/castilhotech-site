/**
 * Pós-build: calcula o hash SHA-256 de cada <script> e <style> embutido nas
 * páginas de dist/ e preenche {{CSP_SCRIPT}} e {{CSP_STYLE}} em dist/_headers.
 * Assim o Content-Security-Policy libera só o código que o próprio site gerou.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');

async function* paginas(pasta) {
  for (const item of await readdir(pasta, { withFileTypes: true })) {
    const caminho = path.join(pasta, item.name);
    if (item.isDirectory()) yield* paginas(caminho);
    else if (item.name.endsWith('.html')) yield caminho;
  }
}

const hash = (conteudo) => `'sha256-${createHash('sha256').update(conteudo, 'utf8').digest('base64')}'`;
const scripts = new Set();
const estilos = new Set();

for await (const arquivo of paginas(dist)) {
  const html = await readFile(arquivo, 'utf8');
  // <script> sem src (JSON-LD não executa, mas não atrapalha incluir)
  for (const [, atributos, conteudo] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(atributos) || /application\/ld\+json/.test(atributos)) continue;
    if (conteudo.trim()) scripts.add(hash(conteudo));
  }
  for (const [, conteudo] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
    estilos.add(hash(conteudo));
  }
  if (/\sstyle="/.test(html)) {
    console.warn(`[csp] ${path.relative(dist, arquivo)} tem atributo style="": o CSP vai bloqueá-lo.`);
  }
}

const destino = path.join(dist, '_headers');
let headers = await readFile(destino, 'utf8');
if (!headers.includes('{{CSP_SCRIPT}}')) {
  throw new Error('[csp] dist/_headers sem os marcadores {{CSP_SCRIPT}} / {{CSP_STYLE}}.');
}
headers = headers
  .replaceAll('{{CSP_SCRIPT}}', [...scripts].join(' '))
  .replaceAll('{{CSP_STYLE}}', [...estilos].join(' '));
await writeFile(destino, headers);
console.log(`[csp] dist/_headers: ${scripts.size} script(s) e ${estilos.size} estilo(s) com hash.`);
