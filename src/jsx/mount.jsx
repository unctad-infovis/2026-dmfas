import meta from '../meta.json';
import App from './App.jsx';
import { isPlainLeftClick } from './helpers/dom.js';
import { mountEntry } from './helpers/mountEntry.jsx';
import { defaultPageUrl, PREVIEW_PAGES, safeUrl, withAnchor } from './helpers/Parameters.js';

const isUnctadHost = () => location.hostname === 'unctad.org' || location.hostname.endsWith('.unctad.org');

/** Drupal page URLs: url_<page_key> parameters override the default Drupal paths. */
function pageUrlsFrom(parameters) {
  const urls = { home: defaultPageUrl('home'), 'country-profiles': defaultPageUrl('country-profiles') };
  for (const [key, value] of Object.entries(parameters)) {
    if (!key.startsWith('url_') || !value) continue;
    const page = key.slice(4).replaceAll('_', '-');
    urls[page] = safeUrl(value, defaultPageUrl(page));
  }
  return urls;
}

/**
 * Mounts a page body. `preview` enables in-app routing for the combined demo; `Chrome`
 * optionally wraps the demo in the corporate header and footer (passed in by the demo entry only).
 */
export function mount(id, initialPage, { preview = false, Chrome = null } = {}) {
  mountEntry(id, (parameters, container) => {
    // The combined demo routes between pages itself; Drupal embeds and unctad.org always use real page URLs.
    const isDemo = preview && !container.hasAttribute('data-external-app-index') && !isUnctadHost();
    const pageUrls = pageUrlsFrom(parameters);
    const navigate = event => {
      const link = event.target.closest('a[href^="#/"]');
      if (!link || !isPlainLeftClick(event)) return;
      const [key = '', anchor] = link.getAttribute('href').slice(2).split('/');
      const page = key || 'home';
      if (isDemo && PREVIEW_PAGES.includes(page)) return;
      event.preventDefault();
      event.stopPropagation();
      if (page === initialPage && anchor) {
        const hash = `#dmfas-${anchor}`;
        if (location.hash === hash) window.dispatchEvent(new Event('hashchange'));
        else location.hash = hash;
        return;
      }
      const url = Object.hasOwn(pageUrls, page) ? pageUrls[page] : pageUrls.home;
      location.assign(withAnchor(url, anchor ? `dmfas-${anchor}` : ''));
    };
    const app = <App initialPage={initialPage} preview={isDemo} pageUrls={pageUrls} onNavigate={navigate} />;
    return isDemo && Chrome && meta.show_site_header ? <Chrome>{app}</Chrome> : app;
  });
}
