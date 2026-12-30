import { createHash } from 'node:crypto';
import { globSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, serializeOuter } from 'parse5';
import sharp from 'sharp';

const attr = (node, name) => node.attrs.find(a => a.name === name)?.value;
const dark = node => attr(node, 'data-theme-image') === 'dark' || attr(node, 'src')?.endsWith('-dark.png');

// Read only files shipped in this build. Never fetch remote images or read draft media.
async function variants(root, src, paired) {
  const input = await readFile(join(root, src));
  const image = sharp(input);
  const meta = await image.metadata();
  if (meta.pages > 1 || !['png', 'jpeg'].includes(meta.format)) return;
  const { width, height } = meta.autoOrient;
  if (width <= 660) return { width, height };

  // Match the reading column and allow high-DPR displays and zoom. Keep src
  // and links to the original intact, including when a derivative is larger.
  const candidates = [];
  for (const w of new Set([400, 660, 1080, 1320, width])) {
    if (w > width) continue;
    const full = w === width;
    const png = meta.format === 'png';
    if (full && !png) break; // Do not recompress a full-size JPEG.
    const options = png
      ? (paired ? { lossless: true } : { nearLossless: true, quality: 70 })
      : { quality: 90, smartSubsample: true };
    const buffer = await image.clone().autoOrient().resize(w).webp(options).toBuffer();
    if (buffer.length >= input.length) continue;
    const id = createHash('sha256').update(buffer).digest('hex').slice(0, 24);
    const url = '/article-images/' + id + '.webp';
    await writeFile(join(root, url), buffer);
    candidates.push({ url, width: w });
  }
  if (!candidates.length) return { width, height };
  if (candidates.at(-1).width !== width) candidates.push({ url: src, width });
  return { width, height, srcset: candidates.map(c => c.url + ' ' + c.width + 'w').join(', ') };
}

function* articleImages(node, reading = false) {
  if (node.tagName === 'picture' || node.tagName === 'noscript') return;
  if (node.tagName === 'article' && attr(node, 'class')?.split(/\s+/).includes('reading')) reading = true;
  if (reading && node.tagName === 'img') yield node;
  for (const child of node.childNodes ?? []) yield* articleImages(child, reading);
}

// A leading figure (including an image wrapped in a paragraph or link) can be
// the LCP. Subsequent images and alternate themes should stay lazy.
function leadsArticle(node) {
  while (node.parentNode) {
    const parent = node.parentNode;
    for (const child of parent.childNodes) {
      if (child === node) break;
      if (child.tagName || child.value?.trim()) return false;
    }
    if (parent.tagName === 'article') return true;
    node = parent;
  }
  return false;
}

export async function optimizeArticles(root) {
  const assets = new Map();
  await mkdir(join(root, 'article-images'), { recursive: true });
  for (const file of globSync('blog/*/index.html', { cwd: root })) {
    const path = join(root, file);
    const html = await readFile(path, 'utf8');
    const document = parse(html, { sourceCodeLocationInfo: true });
    const edits = [];
    for (const node of articleImages(document)) {
      const src = attr(node, 'src');
      if (!/^\/images\/(?:[\w-]+\/)*[\w.-]+\.(?:png|jpe?g)$/i.test(src) ||
          attr(node, 'srcset') !== undefined || attr(node, 'sizes') !== undefined) continue;
      const siblings = node.parentNode.childNodes.filter(n => n.tagName);
      const next = siblings[siblings.indexOf(node) + 1];
      const paired = dark(node) || (next?.tagName === 'img' && dark(next));
      const key = src + ':' + paired;
      if (!assets.has(key)) assets.set(key, await variants(root, src, paired));
      const data = assets.get(key);
      if (!data) continue;
      const add = (name, value) => node.attrs.push({ name, value: String(value) });
      if (!attr(node, 'width') && !attr(node, 'height')) {
        add('width', data.width);
        add('height', data.height);
        // Rounding a resized variant to whole pixels must not move later paragraphs.
        if (data.srcset && attr(node, 'style') === undefined) {
          add('style', 'aspect-ratio:' + data.width + '/' + data.height);
        }
      }
      if (!attr(node, 'loading') && attr(node, 'fetchpriority') !== 'high' &&
          (paired || !leadsArticle(node))) add('loading', 'lazy');
      if (data.srcset) {
        add('srcset', data.srcset);
        add('sizes', '(max-width: 550px) calc(100vw - 44px), (max-width: 600px) 92vw, (max-width: 720px) calc(100vw - 60px), 660px');
      }
      edits.push({ ...node.sourceCodeLocation.startTag, markup: serializeOuter(node) });
    }
    // Preserve Astro's inline scripts, structured data and all non-image markup.
    if (!edits.length) continue;
    let result = html;
    for (const { startOffset, endOffset, markup } of edits.reverse()) {
      result = result.slice(0, startOffset) + markup + result.slice(endOffset);
    }
    await writeFile(path, result);
  }
}

export function articleImagesIntegration() {
  return {
    name: 'journal-images',
    hooks: { 'astro:build:done': ({ dir }) => optimizeArticles(fileURLToPath(dir)) },
  };
}
