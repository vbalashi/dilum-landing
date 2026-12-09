import {appendFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import registry from '../src/i18n/locales.json' with {type:'json'};

const landing = 'https://2000nl.app';
const paths = new Map(Object.entries(registry).map(([locale, config]) => [
  config.prefix + '/2000nl/', locale === 'en' ? landing + '/' : landing + config.prefix + '/2000nl/',
]));

export function studioProductRedirects() {
  return {
    name: 'studio-product-redirects',
    hooks: {
      'astro:build:done': ({dir}) => {
        if (process.env.SITE_PREVIEW === 'true') return;
        const rules = [];
        for (const [path, destination] of paths) {
          rules.push(path + ' ' + destination + ' 301', path.slice(0, -1) + ' ' + destination + ' 301');
        }
        appendFileSync(fileURLToPath(new URL('_redirects', dir)), '\n' + rules.join('\n') + '\n');
      },
    },
  };
}
