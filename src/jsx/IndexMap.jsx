import './theme.css';
import { useMemo, useState } from 'react';
import countries from '../data/countries.json';
import DmfasMap, { DIRECTORY_INTRO } from './components/DmfasMap.jsx';
import { MapContext } from './components/SiteContext.jsx';
import { mountEntry } from './helpers/mountEntry.jsx';
import { booleanParameter, defaultPageUrl, safeUrl, withAnchor } from './helpers/Parameters.js';
import { validProfile } from './helpers/profiles.js';

const INTRO_PARAMETERS = {
  eyebrow: 'intro_eyebrow',
  title: 'intro_title',
  lead: 'intro_lead',
  noteLabel: 'intro_note_label',
  note: 'intro_note'
};

function findCountry(value) {
  const requested = String(value || '').toLowerCase();
  return Object.keys(countries).find(code => code === requested || countries[code].iso2 === requested) || null;
}

function MapEmbed({ params }) {
  const flag = (key, fallback = true) => booleanParameter(params, key, fallback);
  const [selectedCountry, setSelectedCountry] = useState(() => findCountry(params.country));
  const intro = flag('show_intro')
    ? Object.fromEntries(
        Object.entries(INTRO_PARAMETERS).map(([field, key]) => [
          field,
          typeof params[key] === 'string' ? params[key] : DIRECTORY_INTRO[field]
        ])
      )
    : null;
  const map = useMemo(() => {
    const profilesUrl = safeUrl(params.url_country_profiles, defaultPageUrl('country-profiles'));
    const openProfile = key => {
      if (validProfile(key)) location.assign(withAnchor(profilesUrl, `dmfas-profile-${key}`));
    };
    return { selectedCountry, setSelectedCountry, openProfile };
  }, [selectedCountry, params.url_country_profiles]);
  return (
    <MapContext value={map}>
      <div className="app">
        <DmfasMap
          id="dmfas-standalone-map"
          intro={intro}
          showSearch={flag('show_search')}
          showLegend={flag('show_legend')}
          showLegendCounts={flag('show_legend_counts')}
          showSources={flag('show_sources')}
        />
      </div>
    </MapContext>
  );
}

mountEntry('app-root-2026-dmfas-map', params => <MapEmbed params={params} />);
