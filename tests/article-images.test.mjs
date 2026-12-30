import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import sharp from 'sharp';
import { optimizeArticles } from '../scripts/article-images.mjs';

async function fixture(t, body) {
  const root = await mkdtemp(join(tmpdir(), 'dilum-article-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'blog/post'), { recursive: true });
  await mkdir(join(root, 'images'));
  const page = join(root, 'blog/post/index.html');
  await writeFile(page, '<article class="reading">' + body + '</article>');
  return { root, page };
}

test('resize candidates are bounded, preserve the original and keep the first figure discoverable', async t => {
  const { root, page } = await fixture(t, '<figure><img src="/images/photo.jpg" alt="A &amp; B"><figcaption>Caption</figcaption></figure>');
  const pixels = Buffer.alloc(800 * 450 * 3);
  for (let i = 0; i < pixels.length; i++) pixels[i] = (i * 13 + (i >> 7)) % 255;
  const jpeg = await sharp(pixels, { raw: { width: 800, height: 450, channels: 3 } }).jpeg().toBuffer();
  const file = join(root, 'images/photo.jpg');
  await writeFile(file, jpeg);
  await optimizeArticles(root);
  const html = await readFile(page, 'utf8');
  assert.match(html, /width="800" height="450"/);
  assert.match(html, /alt="A &amp; B"/);
  assert.match(html, /<figcaption>Caption<\/figcaption>/);
  assert.doesNotMatch(html, /loading="lazy"/);
  assert.match(html, /\/images\/photo.jpg 800w/);
  const variants = [...html.matchAll(/(\/article-images\/[a-f0-9]+\.webp) (\d+)w/g)];
  assert.ok(variants.length);
  for (const [, url, width] of variants) {
    const image = await readFile(join(root, url));
    assert.ok(image.length < jpeg.length);
    assert.equal((await sharp(image).metadata()).width, Number(width));
    assert.ok(Number(width) < 800);
  }
  assert.deepEqual(await readFile(file), jpeg);
});

test('both kinds of theme pairs stay adjacent and lazy, with lossless full-size UI', async t => {
  const { root, page } = await fixture(t, '<p>Copy</p><figure><img src="/images/a.png"><img src="/images/b.png" data-theme-image="dark"></figure>' +
    '<p><img src="/images/a.png"> <img src="/images/a-dark.png"></p>');
  const png = await sharp({ create: { width: 900, height: 500, channels: 4, background: '#456' } }).png().toBuffer();
  for (const name of ['a.png', 'b.png', 'a-dark.png']) await writeFile(join(root, 'images', name), png);
  await optimizeArticles(root);
  const html = await readFile(page, 'utf8');
  assert.equal(html.match(/loading="lazy"/g).length, 4);
  assert.match(html, /><img src="\/images\/b.png" data-theme-image="dark"/);
  assert.match(html, /> <img src="\/images\/a-dark.png"/);
  const [, full] = html.match(/(\/article-images\/[a-f0-9]+\.webp) 900w/);
  assert.deepEqual(await sharp(join(root, full)).ensureAlpha().raw().toBuffer(), await sharp(png).raw().toBuffer());
  await optimizeArticles(root);
  assert.equal(await readFile(page, 'utf8'), html);
});

test('ignore unrelated markup, remote URLs, traversal, animated GIFs and authored sources', async t => {
  const body = '<picture><img src="/images/hero.jpg"></picture><img src="/images/a.png" srcset="a.png 1x">' +
    '<img src="https://example.org/i.png"><img src="/images/../outside.png"><img src="/images/anim.gif">' +
    '<script>const text = \'<img src="/images/ignore.png">\'</script>';
  const { root, page } = await fixture(t, body);
  const original = await readFile(page);
  await optimizeArticles(root);
  assert.deepEqual(await readFile(page), original);
});
