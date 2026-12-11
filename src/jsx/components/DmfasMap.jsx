import { useEffect, useRef } from 'react';
import countries from '../../data/countries.json';
import { scrollBehavior } from '../helpers/dom.js';
import { CountryMap, CountryPanel, CountrySearch } from './CountryMap.jsx';
import { DmfasMapArtwork } from './DmfasMapArtwork.jsx';
import MapVersionLegend from './MapVersionLegend.jsx';
import { useMap } from './SiteContext.jsx';
import './DmfasMap.css';

/** Default directory intro. Pass `intro` to DmfasMap to show it; any field set to '' is hidden. */
export const DIRECTORY_INTRO = {
  eyebrow: 'Explore the country directory',
  title: 'Find an institution using DMFAS',
  lead: 'Select a highlighted country or search by name to see user institutions, when they began using DMFAS and the software version recorded.',
  noteLabel: 'Directory: October 2026.',
  note: 'The map and list show the 64 countries using DMFAS.'
};

function MapIntro({ id, intro }) {
  const { eyebrow, title, lead, noteLabel, note } = intro;
  if (!eyebrow && !title && !lead && !noteLabel && !note) return null;
  return (
    <div className="dmfas-map-intro">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      {title && <h2 id={`${id}-title`}>{title}</h2>}
      {lead && <p className="lead">{lead}</p>}
      {(noteLabel || note) && (
        <p className="src meta_row">
          {noteLabel && <b>{noteLabel}</b>}
          {noteLabel && note ? ' ' : ''}
          {note}
        </p>
      )}
    </div>
  );
}

export default function DmfasMap({
  id,
  intro = null,
  showLegendCounts = true,
  showSources = true,
  showSearch = true,
  deferLoading = false,
  showLegend = true
}) {
  const { selectedCountry, setSelectedCountry } = useMap();
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const searchId = `${id}-search`;
  function restoreMapFocus() {
    stageRef.current?.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (selectedCountry && matchMedia('(max-width: 800px)').matches) {
      cardRef.current?.scrollIntoView({
        block: 'nearest',
        behavior: scrollBehavior()
      });
    }
  }, [selectedCountry]);
  return (
    <section
      className="dmfas-map-section"
      id={id}
      aria-label={intro?.title ? undefined : 'DMFAS country map'}
      aria-labelledby={intro?.title ? `${id}-title` : undefined}
      onKeyDown={event => {
        if (event.key === 'Escape' && selectedCountry) {
          restoreMapFocus();
          setSelectedCountry(null);
        }
      }}
    >
      {intro && <MapIntro id={id} intro={intro} />}
      {/* Always rendered, so screen readers announce the first selection too. */}
      <p className="visually-hidden" aria-live="polite">
        {countries[selectedCountry] ? `${countries[selectedCountry].n} selected` : ''}
      </p>
      <div className="dmfas-unified-map">
        {showSearch && (
          <div className="dmfas-map-toolbar">
            <div className="dmfas-map-search">
              <label htmlFor={searchId}>Select a country</label>
              <CountrySearch inputId={searchId} />
            </div>
          </div>
        )}
        <div className="dmfas-map-stage" ref={stageRef}>
          <CountryMap>
            <DmfasMapArtwork id={`${id}-svg`} deferLoading={deferLoading} showSearch={showSearch} />
          </CountryMap>
          {selectedCountry && (
            <aside className="dmfas-map-card" ref={cardRef} aria-label="Selected country details">
              <CountryPanel onClose={restoreMapFocus} />
            </aside>
          )}
        </div>
        {showLegend && <MapVersionLegend showCounts={showLegendCounts} />}
        <div className="dmfas-map-source">
          {showSources && (
            <>
              <p className="source-heading">Source and map note</p>
              <p>Country coverage: DMFAS Interim Annual Report 2026, October 2026.</p>
            </>
          )}
          <p>
            <a href="https://unctad.org/map-disclaimer">Map disclaimer</a>
          </p>
        </div>
      </div>
    </section>
  );
}
