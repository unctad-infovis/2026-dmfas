import CircleFlag from '@unctad-infovis/general-tools/components/CircleFlag.jsx';
import countries from '../../data/countries.json';
import countryDebtCharts from '../../data/country-debt-charts.json';
import profiles from '../../data/profiles.json';
import RollingNumber from './RollingNumber.jsx';
import './ProfileSummary.css';

export default function ProfileSummary({ countryKey }) {
  const profile = profiles.find(p => p.key === countryKey);
  const country = countries[profile.code];
  const debt = countryDebtCharts[countryKey].data.find(point => point.label === '2025' && !point.projected);
  return (
    <header className="profile-overview-header">
      <div className="profile-identity">
        {/* Decorative: the country name follows, so the flag's "ZM"-style alt text is hidden. */}
        <span className="profile-flag" aria-hidden="true">
          <CircleFlag countryCode={country.iso2} height={48} />
        </span>
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.headline}</p>
        </div>
      </div>
      <div className="profile-dashboard-summary">
        <div className="profile-dashboard-metric">
          <strong>{country.v}</strong>
          <span>Current software version</span>
        </div>
        <div className="profile-dashboard-metric">
          <strong>{profile.since}</strong>
          <span>Using DMFAS since</span>
        </div>
        {debt && (
          <div className="profile-dashboard-metric">
            <strong>
              <RollingNumber value={debt.value} decimals={Number.isInteger(debt.value) ? 0 : 1} suffix="%" />
            </strong>
            <span>Public debt, % of GDP · {debt.label}</span>
          </div>
        )}
      </div>
      {profile.upgrade && <p className="profile-software-upgrade">Upgrade: {profile.upgrade}</p>}
    </header>
  );
}
