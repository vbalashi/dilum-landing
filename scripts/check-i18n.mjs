import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import './check-translations.mjs';
const pages=[];
function walk(dir){for(const f of readdirSync(dir,{withFileTypes:true})){const path=join(dir,f.name);if(f.isDirectory())walk(path);else if(path.endsWith('.html'))pages.push(path);}}
walk('dist');
function alternates(html){return [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m=>[m[1],m[2]]);}
const sitemap=readFileSync('dist/sitemap.xml','utf8');
for(const path of pages){
 const html=readFileSync(path,'utf8');const variants=alternates(html);if(!variants.length)continue;
 const language=html.match(/<html[^>]*lang="([^"]+)"/)[1];
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)[1];
 assert.ok(variants.some(([lang,url])=>lang===language&&url===canonical),`${path}: self hreflang matches canonical and html lang`);
 assert.equal(new Set(variants.map(([lang])=>lang)).size,variants.length,`${path}: no duplicate language alternates`);
 assert.ok(variants.some(([lang])=>lang==='x-default'),`${path}: default language route`);
 for(const [lang,url] of variants){
   const target=join('dist',url==='https://2000nl.app/'?'/2000nl/':new URL(url).pathname,'index.html');assert.ok(existsSync(target),`${path}: real alternate route ${url}`);
   const peer=readFileSync(target,'utf8');
   assert.deepEqual(alternates(peer),variants,`${path}: reciprocal complete alternate set on ${url}`);
   if(lang!=='x-default')assert.ok(peer.includes(`<html lang="${lang}"`),`${url}: html language matches alternate`);
   if(process.env.SITE_PREVIEW!=='true')assert.equal(sitemap.includes(`<loc>${url}</loc>`),new URL(url).hostname==='dilum.io',`${url}: studio sitemap contains only studio URLs`);
 }
}
const localeRegistry=JSON.parse(readFileSync('src/i18n/locales.json','utf8'));
for(const [locale,config]of Object.entries(localeRegistry)){
 const htmlLanguage=`<html lang="${locale}" dir="${config.direction ?? 'ltr'}"`;
 const catalogPath=`dist${config.prefix}/products/index.html`;
 const catalog=readFileSync(catalogPath,'utf8');
 assert.ok(catalog.includes(htmlLanguage),`${catalogPath}: catalog language and direction`);
 assert.ok(catalog.includes('data-language-switch'),`${catalogPath}: catalog language selector`);
 assert.equal([...catalog.matchAll(/data-language-link=/g)].length,Object.keys(localeRegistry).length,`${catalogPath}: every locale is selectable`);
 assert.match(catalog,/2000<span class="catalog-wordmark-accent">nl<\/span>/,`${catalogPath}: 2000nl wordmark`);
 assert.match(catalog,/Audio<span class="catalog-wordmark-accent">Films<\/span>/,`${catalogPath}: AudioFilms wordmark`);
 assert.match(catalog,/<img src="\/images\/pontix\/icon\.png"[^>]*>Pontix/,`${catalogPath}: Pontix icon with name`);
 for(const product of ['2000nl','audiofilms','pontix']){
  const path=`dist${config.prefix}/${product}/index.html`;
  const html=readFileSync(path,'utf8');
  assert.ok(html.includes(htmlLanguage),`${path}: page language and direction`);
  assert.ok(html.includes('data-language-switch'),`${path}: language selector`);
  const self=product==='2000nl'?(locale==='en'?'https://2000nl.app/':`https://2000nl.app${config.prefix}/2000nl/`):new URL(`https://dilum.io${config.prefix}/${product}/`).href;
  assert.ok(html.includes(`rel="canonical" href="${self}"`),`${path}: canonical`);
  if(product==='2000nl'){
   assert.match(html, /class="nl-button" href="https:\/\/app\.2000nl\.app\/"/, `${path}: direct app link`);
   assert.match(html, /id="waitlist"[^>]*>\s*<a class="nl-button" href="https:\/\/app\.2000nl\.app\/"/, `${path}: old waitlist links reach the app button`);
   assert.doesNotMatch(html, /<form\b|data-waitlist|name="earlyTester"/, `${path}: waitlist intake removed`);
   assert.match(html, /data-domains="dilum\.io,2000nl\.app"/, `${path}: tracker restricted to production landing hosts`);
   const appEvents=[...html.matchAll(/<a class="nl-button" href="https:\/\/app\.2000nl\.app\/" data-umami-event="open_app" data-umami-event-placement="([^"]+)" data-umami-event-locale="([^"]+)"/g)];
   assert.deepEqual(appEvents.map(([,placement,language])=>[placement,language]),[['hero',locale],['bottom',locale]],`${path}: both app links record their placement and locale`);
  }
  const catalogUrl=`${config.prefix}/products/`;
  assert.ok(html.includes(`href="${catalogUrl}"`),`${path}: localized catalog breadcrumb/menu`);
  const catalogLink=product==='2000nl'?self:`${config.prefix}/${product}/`;
  assert.ok(catalog.includes(`href="${catalogLink}"`),`${catalogPath}: localized ${product} link`);
  if(product==='2000nl') assert.equal(catalog.split(`href="${catalogLink}"`).length-1,2,`${catalogPath}: both product links use the canonical host`);
  if(locale!=='en'){
   assert.ok(!html.includes('href="/products/"'),`${path}: no English catalog links`);
   assert.ok(!catalog.includes(`href="/${product}/"`),`${catalogPath}: no English product links`);
  }
  // Product-to-product links keep the visitor's selected locale.
  for(const peer of ['2000nl','audiofilms','pontix'].filter(p=>p!==product)){
   if(html.includes(`href="/${peer}/"`))assert.equal(locale,'en',`${path}: untranslated cross-product link`);
  }
 }
}
console.log('PASS: all product locales, self-canonical, reciprocal hreflang, menus, cross-product links, direct app access and sitemap');
