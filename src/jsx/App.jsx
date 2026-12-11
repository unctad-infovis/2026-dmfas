import './theme.css';
import { lazy, Suspense, startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import meta from '../meta.json';
import PageTop from './components/PageTop.jsx';
import { MapContext, SiteContext } from './components/SiteContext.jsx';
import { scrollToSelector } from './helpers/dom.js';
import { defaultPageUrl, parsePreviewRoute, safeUrl, withAnchor } from './helpers/Parameters.js';
import { validProfile } from './helpers/profiles.js';

const pages = {
  home: lazy(() => import('./pages/HomePage.jsx')),
  'country-profiles': lazy(() => import('./pages/CountryProfilesPage.jsx'))
};

function readRoute(initialPage, preview) {
  return preview
    ? parsePreviewRoute(location.hash, initialPage)
    : { page: initialPage, anchor: location.hash.startsWith('#dmfas-') ? location.hash.slice(7) : '' };
}
export default function App({ initialPage = 'home', preview = false, pageUrls = {}, onNavigate }) {
  const [route, setRoute] = useState(() => readRoute(initialPage, preview));
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [profile, setProfileState] = useState('zm');
  // Retain the current page while a first-time country profile loads.
  const setProfile = useCallback(key => {
    startTransition(() => setProfileState(key));
  }, []);

  const appRef = useRef(null);
  const firstRoute = useRef(true);

  useEffect(() => {
    const update = () => setRoute(readRoute(initialPage, preview));
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('hashchange', update);
    };
  }, [initialPage, preview]);

  useEffect(() => {
    if (route.anchor.startsWith('profile-') && validProfile(route.anchor.slice(8))) setProfile(route.anchor.slice(8));
    if (preview) document.title = `${meta.pages.find(p => p.key === route.page)?.title ?? 'DMFAS'} | UNCTAD`;
  }, [route, preview, setProfile]);

  // Lazy pages can mount after route state changes. Observe this app only and
  // focus/scroll once its page is ready, then disconnect immediately.
  useEffect(() => {
    let done = false;
    const initially = firstRoute.current;
    firstRoute.current = false;
    const position = () => {
      if (done || !appRef.current?.querySelector(`[data-page="${route.page}"]`)) return;
      const target = route.anchor
        ? appRef.current.querySelector(`#dmfas-${CSS.escape(route.anchor)}`)
        : appRef.current.querySelector('h1, h2');
      // A newly selected profile stays hidden until its code loads; scrolling to it then would do nothing.
      if (target?.closest('[hidden]')) return;
      if (target && (route.anchor || !initially)) {
        done = true;
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        if (route.anchor) scrollToSelector(`#${CSS.escape(target.id)}`, appRef.current);
        else if (preview) window.scrollTo({ top: 0, behavior: 'instant' });
        else
          appRef.current.scrollIntoView({
            block: 'start',
            behavior: 'instant'
          });
      } else done = true;
      if (done) observer.disconnect();
    };
    const observer = new MutationObserver(position);
    observer.observe(appRef.current, { attributeFilter: ['hidden'], childList: true, subtree: true });
    position();
    return () => observer.disconnect();
  }, [route, preview]);

  const openProfile = useCallback(
    key => {
      if (!validProfile(key)) return;
      if (!preview) {
        const url = withAnchor(
          safeUrl(pageUrls['country-profiles'], defaultPageUrl('country-profiles')),
          `dmfas-profile-${key}`
        );
        // Already on this profile (same URL and hash): no hashchange fires, so scroll to it here.
        if (url === location.href) scrollToSelector(`#dmfas-profile-${key}`, appRef.current);
        else location.assign(url);
        return;
      }
      setProfile(key);
      const hash = `#/country-profiles/profile-${key}`;
      if (location.hash === hash) {
        appRef.current.querySelector(`#dmfas-profile-${key}`)?.scrollIntoView({ block: 'start' });
      } else location.hash = hash;
    },
    [preview, pageUrls['country-profiles'], setProfile]
  );
  const mapValue = useMemo(
    () => ({ selectedCountry, setSelectedCountry, openProfile }),
    [selectedCountry, openProfile]
  );

  // A same-page "#/<page>/<anchor>" link in the combined demo: clicking the current hash again re-scrolls to it.
  function handleClick(event) {
    const jump = event.target.closest('a[href^="#/"]');
    if (!jump) return;
    const next = jump.getAttribute('href');
    const parts = next.slice(2).split('/');
    if (parts[0] === route.page && parts[1]) {
      event.preventDefault();
      if (location.hash === next) setRoute(readRoute(initialPage, preview));
      else location.hash = next;
    }
  }

  // Stable context values: consumers re-render only when the profile or URLs change.
  const pageUrl = useCallback(
    (key, anchor) => withAnchor(safeUrl(pageUrls[key], defaultPageUrl(key)), anchor || ''),
    [pageUrls]
  );
  const siteValue = useMemo(() => ({ preview, pageUrl, profile, setProfile }), [preview, pageUrl, profile, setProfile]);

  const Page = pages[route.page];
  return (
    <SiteContext value={siteValue}>
      {/* Links/buttons own keyboard activation; this wrapper delegates bubbling clicks. */}
      <MapContext value={mapValue}>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: Delegated events from native links/buttons. */}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: Native controls own keyboard activation. */}
        <div
          className={`app dmfas-app pg-${route.page}`}
          ref={appRef}
          onClick={handleClick}
          onClickCapture={onNavigate}
        >
          <Suspense
            fallback={
              <p className="dmfas-loading" role="status">
                Loading DMFAS…
              </p>
            }
          >
            <Page />
          </Suspense>
          <PageTop appRef={appRef} />
        </div>
      </MapContext>
    </SiteContext>
  );
}
