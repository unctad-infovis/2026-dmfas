import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import countries from '../../data/countries.json';
import { getMapVersion } from '../helpers/MapVersions.js';
import { useMap } from './SiteContext.jsx';

const ORDER = Object.keys(countries).sort((a, b) => countries[a].n.localeCompare(countries[b].n));
const STEPS = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export function DmfasMapArtwork({ id, deferLoading = false, showSearch = true }) {
  const { selectedCountry } = useMap();
  const container = useRef(null);
  const chart = useRef(null);
  const active = useRef(selectedCountry || ORDER[0]);
  const selection = useRef(selectedCountry);
  const [status, setStatus] = useState('loading');
  const [requested, setRequested] = useState(!deferLoading);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (requested) return;
    if (!('IntersectionObserver' in window)) {
      setRequested(true);
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setRequested(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, [requested]);

  const updateAccessibility = useCallback(map => {
    const tabStop = selection.current || active.current;
    map.series[0].points.forEach(point => {
      const element = point.graphic?.element;
      const code = point.options.code;
      if (!element) return;
      if (!countries[code]) {
        element.style.pointerEvents = 'none';
        return;
      }
      element.classList.add('home-country');
      element.setAttribute('data-code', code);
      element.setAttribute('role', 'button');
      element.setAttribute('aria-label', countries[code].n + ' · ' + getMapVersion(countries[code]).label);
      element.setAttribute('aria-pressed', String(selection.current === code));
      element.setAttribute('tabindex', tabStop === code ? '0' : '-1');
    });
  }, []);

  useEffect(() => {
    if (!requested) return;
    let disposed = false;
    let resize;
    let frame;
    let instance;
    setStatus('loading');
    import('../helpers/dmfasMap.js')
      .then(async module => ({ module, prepared: await module.loadMapData() }))
      .then(({ module, prepared }) => {
        if (disposed) return;
        const map = module.createDmfasMap(container.current, updateAccessibility, prepared);
        instance = map;
        chart.current = map;
        map.renderer.box.setAttribute('role', 'group');
        map.renderer.box.setAttribute('aria-label', 'DMFAS user countries, October 2026');
        let lastWidth = container.current.clientWidth;
        resize = new ResizeObserver(() => {
          const width = container.current?.clientWidth;
          if (!width || Math.abs(width - lastWidth) < 1) return;
          lastWidth = width;
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => map.setSize(width, (width * 597.1) / 1400, false));
        });
        resize.observe(container.current);
        setStatus('ready');
      })
      .catch(error => {
        if (!disposed) {
          console.error('[2026-dmfas] Map failed', { attempt, error });
          setStatus('error');
        }
      });
    return () => {
      disposed = true;
      resize?.disconnect();
      cancelAnimationFrame(frame);
      instance?.destroy();
      if (chart.current === instance) chart.current = null;
    };
  }, [updateAccessibility, requested, attempt]);

  useLayoutEffect(() => {
    selection.current = selectedCountry;
    if (chart.current) updateAccessibility(chart.current);
  }, [selectedCountry, updateAccessibility]);

  return (
    <div
      className="dmfas-map-artwork"
      role="group"
      aria-label="Interactive DMFAS country map"
      aria-describedby={`${id}-keys`}
      id={id}
      onFocus={event => {
        const code = event.target.dataset?.code;
        if (code) {
          active.current = code;
          if (chart.current) updateAccessibility(chart.current);
        }
      }}
      onKeyDown={event => {
        const code = event.target.closest('[data-code]')?.dataset.code;
        if (!countries[code]) return;
        const index = ORDER.indexOf(code);
        let next;
        if (event.key in STEPS) next = (index + STEPS[event.key] + ORDER.length) % ORDER.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = ORDER.length - 1;
        else return;
        event.preventDefault();
        active.current = ORDER[next];
        container.current.querySelector('[data-code="' + ORDER[next] + '"]')?.focus();
      }}
    >
      <p className="visually-hidden" id={`${id}-keys`}>
        Use the arrow keys to move between countries, and Enter to select one.
      </p>
      <div ref={container} />
      {status !== 'ready' && (
        <p role="status">
          {status === 'error' ? (
            <>
              Map could not be loaded.{showSearch ? ' You can still use the country selector above.' : ''}{' '}
              <button type="button" onClick={() => setAttempt(value => value + 1)}>
                Retry map
              </button>
            </>
          ) : (
            'Loading country map…'
          )}
        </p>
      )}
    </div>
  );
}
