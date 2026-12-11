import { validProfile } from './profiles.js';

export const PREVIEW_PAGES = ['home', 'country-profiles'];

/** Drupal page paths used when no url_<page_key> parameter is set. */
const SECTION = '/topic/debt-and-finance/dmfas';
const PAGE_PATHS = {
  home: '/dmfas',
  'country-profiles': `${SECTION}/our-clients`,
  about: `${SECTION}/about`,
  'debt-offices': `${SECTION}/debt-offices`,
  'donors-partners': `${SECTION}/donors-and-partners`,
  'advisory-group': `${SECTION}/advisory-group`
};
export const defaultPageUrl = page => PAGE_PATHS[page] ?? `${SECTION}/${page}`;

/** Read only supported, primitive Drupal parameters. */
export function readParameters(root, search = location.search) {
  let input;
  try {
    input = root?.hasAttribute('data-external-app-index')
      ? JSON.parse(root.dataset.externalAppParameters || '{}')
      : Object.fromEntries(new URLSearchParams(search));
  } catch {
    return {};
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const allowed = new Set([
    'variant',
    'country',
    'show_search',
    'show_legend',
    'show_legend_counts',
    'show_sources',
    'show_intro',
    'intro_eyebrow',
    'intro_title',
    'intro_lead',
    'intro_note_label',
    'intro_note',
    'url_home',
    'url_country_profiles',
    'url_about',
    'url_debt_offices',
    'url_donors_partners',
    'url_advisory_group'
  ]);
  return Object.fromEntries(
    Object.entries(input).filter(
      ([key, value]) =>
        allowed.has(key) &&
        (key.startsWith('show_') ? [true, false, 'true', 'false'].includes(value) : typeof value === 'string')
    )
  );
}
export function safeUrl(value, fallback, base = location.href) {
  try {
    const url = new URL(typeof value === 'string' ? value : fallback, base);
    if (['http:', 'https:'].includes(url.protocol)) return url.href;
  } catch {}
  return new URL(fallback, base).href;
}
export function withAnchor(url, anchor, base = location.href) {
  const result = new URL(url, base);
  result.hash = anchor;
  return result.href;
}
export function booleanParameter(params, key, fallback) {
  const value = params[key];
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  return fallback;
}

/** Preview navigation is limited to the two supported pages. */
export function parsePreviewRoute(hash, fallback = 'home') {
  const [requested, anchor = ''] = hash.replace(/^#\/?/, '').split('/');
  // No hash keeps the entry's own page; an unknown page falls back to home.
  let page = hash ? 'home' : fallback;
  if (PREVIEW_PAGES.includes(requested)) page = requested;
  const invalidProfile = anchor.startsWith('profile-') && !validProfile(anchor.slice(8));
  return { page, anchor: invalidProfile ? '' : anchor };
}
