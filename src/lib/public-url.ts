/** Public address of a page emitted by the shared studio build. */
export function publicUrl(path: string, site: URL | undefined) {
  if (path === '/2000nl/') return 'https://2000nl.app/';
  if (/^\/[a-z]{2}\/2000nl\/$/.test(path)) return new URL(path, 'https://2000nl.app').href;
  return new URL(path, site).href;
}
