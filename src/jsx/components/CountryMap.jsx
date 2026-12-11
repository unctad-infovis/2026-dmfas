import CircleFlag from '@unctad-infovis/general-tools/components/CircleFlag.jsx';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import countries from '../../data/countries.json';
import { getMapVersion } from '../helpers/MapVersions.js';
import { profileKeyByCode } from '../helpers/profiles.js';
import { useMap } from './SiteContext.jsx';
import './CountryMap.css';

export function CountryMap({ children }) {
  const { setSelectedCountry } = useMap();
  const [tip, setTip] = useState(null);
  const frame = useRef(null);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function select(event) {
    const code = event.target.closest('[data-code]')?.dataset.code;
    if (!countries[code]) return;
    setSelectedCountry(code);
  }
  return (
    <section
      aria-label="Interactive country map"
      className="dmfas-map-control"
      onClick={select}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select(event);
        }
      }}
      onMouseMove={event => {
        const code = event.target.closest('[data-code]')?.dataset.code;
        if (!countries[code] && !tip) return;
        // Measure and update at most once per frame, not on every mouse event.
        const { clientX, clientY, currentTarget } = event;
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => {
          if (!countries[code]) return setTip(null);
          const bounds = currentTarget.getBoundingClientRect();
          setTip({
            text: `${countries[code].n} · ${getMapVersion(countries[code]).label}`,
            x: Math.max(0, Math.min(clientX - bounds.left + 12, bounds.width - 220)),
            y: clientY - bounds.top + 12
          });
        });
      }}
      onMouseLeave={() => {
        cancelAnimationFrame(frame.current);
        setTip(null);
      }}
    >
      {children}
      {tip && (
        <div className="tip" role="tooltip" style={{ left: tip.x, top: tip.y }}>
          {tip.text}
        </div>
      )}
    </section>
  );
}

export function CountryPanel({ onClose }) {
  const { selectedCountry, setSelectedCountry, openProfile } = useMap();
  const country = countries[selectedCountry];
  if (!country) return null;
  return (
    <div>
      <button
        className="mclose"
        type="button"
        aria-label="Clear country selection"
        onClick={() => {
          setSelectedCountry(null);
          onClose?.();
        }}
      >
        ×
      </button>
      <div className="tag">
        {getMapVersion(country).id === 'planned'
          ? 'DMFAS 7 installation planned · current version unspecified'
          : `Reported country version: ${country.v}`}
        {country.r ? ' · reactivating' : ''}
      </div>
      <h3>{country.n}</h3>
      <ul>
        {country.i.map(([name, year]) => (
          <li key={name}>
            <b>{name}</b>
            <span>Cooperation began in {year}</span>
          </li>
        ))}
      </ul>
      {country.t && <p>{country.t}</p>}
      <p className="srcl">Status in October 2026</p>
      {profileKeyByCode[selectedCountry] && (
        <button className="sbtn" type="button" onClick={() => openProfile(profileKeyByCode[selectedCountry])}>
          Read the {country.n} profile
        </button>
      )}
    </div>
  );
}

export function CountrySelect({
  inputId = 'dmfas-q',
  options = countries,
  selectedCountry,
  setSelectedCountry,
  clearable = true
}) {
  const sorted = useMemo(() => Object.entries(options).sort((a, b) => a[1].n.localeCompare(b[1].n)), [options]);
  const listId = useId();
  const ref = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const matches = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return needle ? sorted.filter(([, c]) => c.n.toLocaleLowerCase().includes(needle)) : sorted;
  }, [sorted, query]);
  const previousCountry = useRef(selectedCountry);
  useEffect(() => {
    if (previousCountry.current !== selectedCountry) {
      setQuery('');
      setOpen(false);
      setActive(-1);
    }
    previousCountry.current = selectedCountry;
  }, [selectedCountry]);
  // Close on a pointer press outside; listen only while the list is open.
  useEffect(() => {
    if (!open) return;
    const outside = e => {
      if (!ref.current?.contains(e.target)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  function choose(code) {
    setSelectedCountry(code);
    setQuery('');
    setOpen(false);
    setActive(-1);
  }
  return (
    <div className="cs_wrap" ref={ref}>
      <div className={`cs_field${open ? ' cs_field--open' : ''}${selectedCountry ? ' cs_field--filled' : ''}`}>
        {selectedCountry && !open && options[selectedCountry] && (
          <span className="cs_flag cs_selected_flag" aria-hidden="true">
            <CircleFlag countryCode={options[selectedCountry].iso2} width={18} height={18} />
          </span>
        )}
        <input
          id={inputId}
          ref={inputRef}
          className="cs_input"
          type="text"
          role="combobox"
          aria-label="Select a DMFAS country"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && active >= 0 && matches[active] ? `${listId}-${active}` : undefined}
          placeholder="Select a country…"
          autoComplete="off"
          spellCheck={false}
          value={open ? query : (options[selectedCountry]?.n ?? '')}
          onFocus={() => {
            setQuery('');
            setOpen(true);
          }}
          onClick={() => setOpen(true)}
          onChange={e => {
            setQuery(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={e => {
            if (e.key === 'Escape') {
              e.stopPropagation();
              setOpen(false);
              setQuery('');
            }
            if (e.key === 'Home' && open) {
              e.preventDefault();
              setActive(0);
            }
            if (e.key === 'End' && open) {
              e.preventDefault();
              setActive(matches.length - 1);
            }
            if (e.key === 'Tab') {
              setOpen(false);
              setQuery('');
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              setOpen(true);
              setActive(i => Math.max(0, Math.min(matches.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))));
            }
            if (e.key === 'Enter' && open && matches.length) {
              e.preventDefault();
              choose(matches[Math.max(0, active)][0]);
            }
          }}
        />
        {clearable && selectedCountry && (
          <button className="cs_clear" type="button" aria-label="Clear country selection" onClick={() => choose(null)}>
            ×
          </button>
        )}
      </div>
      {open && (
        <div className="cs_dropdown" id={listId} role="listbox" aria-label="DMFAS countries">
          {matches.length ? (
            matches.map(([code, c], i) => (
              <div
                role="option"
                tabIndex={-1}
                id={`${listId}-${i}`}
                key={code}
                aria-selected={code === selectedCountry}
                className={`cs_item${code === selectedCountry || i === active ? ' cs_item--selected' : ''}`}
                onPointerDown={e => {
                  e.preventDefault();
                  choose(code);
                }}
              >
                <span className="cs_flag" aria-hidden="true">
                  <CircleFlag countryCode={c.iso2} width={18} height={18} />
                </span>
                <span className="cs_name">{c.n}</span>
                <span className="cs_region">{c.v.includes('project') ? 'Planned' : c.v}</span>
              </div>
            ))
          ) : (
            <div className="cs_item" role="status">
              No matching country
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CountrySearch(props) {
  const { selectedCountry, setSelectedCountry } = useMap();
  return <CountrySelect {...props} selectedCountry={selectedCountry} setSelectedCountry={setSelectedCountry} />;
}
