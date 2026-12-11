import countries from '../../data/countries.json';
import { mapVersionCategories } from '../helpers/MapVersions.js';
import './MapVersionLegend.css';

const versionCounts = {};
for (const country of Object.values(countries)) versionCounts[country.v] = (versionCounts[country.v] || 0) + 1;
export default function MapVersionLegend({ showCounts = true }) {
  return (
    <section className="home-map-legend" aria-label="Map legend">
      <p className="home-map-legend-title">Reported version by country · October 2026</p>
      <ul>
        {mapVersionCategories.map(category => {
          const count = versionCounts[category.version] || 0;
          return (
            <li key={category.id}>
              <span className="home-map-swatch" style={{ backgroundColor: category.color }} aria-hidden="true" />
              <span>
                {category.label}{' '}
                {showCounts && (
                  <span className="home-map-legend-count">
                    ({count} {count === 1 ? 'country' : 'countries'})
                  </span>
                )}
              </span>
            </li>
          );
        })}
        <li>
          <span className="home-map-swatch home-map-swatch--none" aria-hidden="true" />
          <span>No entry in this snapshot</span>
        </li>
      </ul>
      <p className="home-map-legend-note">Version is reported by country, not separately for each institution.</p>
    </section>
  );
}
