import assert from 'node:assert/strict';
import {cpSync, existsSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';

const dist = 'dist';
const output = '.pages-assets/2000nl-app-landing';
const preview = process.env.SITE_PREVIEW === 'true';
const studio = 'https://dilum.io';
const branded = 'https://2000nl.app';
const assets = ['_astro', 'fonts', 'icon.svg', 'images/2000nl', 'images/audiofilms/youtube-workspace.jpg', 'third-party-notices.txt'];
const pages = globSync('*/2000nl/index.html', {cwd: dist}).sort();
pages.unshift('2000nl/index.html');
const routes = new Map(pages.map(page => [`/${dirname(page)}/`, page]));
routes.set('/', 'index.html');
const canonicalUrls = pages.map(page => page === '2000nl/index.html' ? branded + '/' : branded + '/' + dirname(page) + '/');

function brandedHtml(page) {
  const html = readFileSync(join(dist, page), 'utf8');
  return html.replace(/\bhref="(\/(?!\/)[^"]*)"/g, (attribute, url) => {
    const path = url.split(/[?#]/)[0];
    if (path === '/2000nl/') return attribute.replace('/2000nl/', '/');
    if ((path !== '/' && routes.has(path)) ||
        assets.some(asset => path === `/${asset}` || path.startsWith(`/${asset}/`))) return attribute;
    return attribute.replace(url, studio + url);
  }).replaceAll('href="https://2000.dilum.io/"', 'href="https://app.2000nl.app/"');
}

assert.ok(pages.length > 1, 'Expected localized product pages in dist');
const outputPages = pages.map((page, index) => {
  const html = brandedHtml(page);
  assert.ok(html.includes(`rel="canonical" href="${canonicalUrls[index]}"`), page);
  assert.ok(html.includes('class="nl-button" href="https://app.2000nl.app/"'), page);
  assert.ok(html.includes('class="brand" href="https://dilum.io/"'), page);
  assert.equal(html.includes('name="robots" content="noindex,nofollow"'), preview, page);
  const alternates = [...html.matchAll(/hreflang="[^"]+" href="(https:\/\/[^"]+)"/g)].map(match => match[1]);
  assert.deepEqual([...new Set(alternates)].sort(), [...canonicalUrls].sort(), page);
  return [page === '2000nl/index.html' ? 'index.html' : page, html];
});
outputPages.push(['404.html', brandedHtml('404.html')]);

rmSync(output, {recursive: true, force: true});
mkdirSync(output, {recursive: true});
for (const asset of assets) cpSync(join(dist, asset), join(output, asset), {recursive: true});
for (const [page, html] of outputPages) {
  for (const [, path] of html.matchAll(/\b(?:src|href)="(\/(?!\/)[^"?#]*)/g)) {
    assert.ok(routes.has(path) || existsSync(join(output, path)), `${page}: missing branded route or asset ${path}`);
  }
  mkdirSync(dirname(join(output, page)), {recursive: true});
  writeFileSync(join(output, page), html);
}
const sitemap = (preview ? [] : canonicalUrls).map(url => `<url><loc>${url}</loc></url>`).join('');
writeFileSync(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemap}</urlset>\n`);
writeFileSync(join(output, 'robots.txt'), preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${branded}/sitemap.xml\n`);
writeFileSync(join(output, '_redirects'), '/2000nl / 302\n/2000nl/ / 302\n');
writeFileSync(join(output, '_headers'), '/*\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Content-Type-Options: nosniff\n');
console.log(`Packaged ${pages.length} product pages for ${branded} (${preview ? 'preview' : 'production'}) in ${output}`);
