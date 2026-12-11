import { useSite } from './SiteContext.jsx';
import './CountryProfile.css';

/**
 * One country's profile panel, controlled by its tab in ProfileNavigation; only the selected
 * profile renders (and loads) its content. Focusable by script (links to #dmfas-profile-<key>
 * move focus here) but not a Tab stop.
 */
export default function CountryProfile({ profileKey, children }) {
  const { profile } = useSite();
  const selected = profile === profileKey;
  return (
    <div
      className="country-profile"
      id={`dmfas-profile-${profileKey}`}
      role="tabpanel"
      aria-labelledby={`dmfas-tab-${profileKey}`}
      tabIndex={-1}
      hidden={!selected}
    >
      {selected ? children : null}
    </div>
  );
}
