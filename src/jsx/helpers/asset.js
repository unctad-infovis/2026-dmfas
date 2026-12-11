/** Resolve app-owned files from the app bundle, never from the embedding Drupal page. */
export function resolveAppAsset(url, moduleUrl, development = false) {
  if (!url || /^(https?:|data:|\/\/)/.test(url)) return url;
  // Vite serves this module from src/jsx/helpers in dev and emits it under js/ in builds.
  const root = new URL(development ? '../../../' : '../', moduleUrl);
  return new URL(url, root).href;
}
export function asset(url) {
  return resolveAppAsset(url, import.meta.url, Boolean(import.meta.env?.DEV));
}
