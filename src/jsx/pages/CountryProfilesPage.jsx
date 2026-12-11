import { lazy, useState } from 'react';
import profiles from '../../data/profiles.json';
import CountryProfile from '../components/CountryProfile.jsx';
import DmfasMap, { DIRECTORY_INTRO } from '../components/DmfasMap.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import PageHero from '../components/PageHero.jsx';
import ProfileNavigation from '../components/ProfileNavigation.jsx';
import './CountryProfilesPage.css';

// Each profile is its own chunk, loaded the first time it is selected.
const PROFILE_LOADERS = {
  zm: () => import('./profiles/ProfileZM.jsx'),
  ss: () => import('./profiles/ProfileSS.jsx'),
  rw: () => import('./profiles/ProfileRW.jsx'),
  mr: () => import('./profiles/ProfileMR.jsx'),
  kg: () => import('./profiles/ProfileKG.jsx'),
  ci: () => import('./profiles/ProfileCI.jsx'),
  ga: () => import('./profiles/ProfileGA.jsx'),
  vn: () => import('./profiles/ProfileVN.jsx')
};

const PROFILE_CONTENT = Object.fromEntries(Object.entries(PROFILE_LOADERS).map(([key, load]) => [key, lazy(load)]));
function RetryableProfile({ profileKey }) {
  const [Content, setContent] = useState(() => PROFILE_CONTENT[profileKey]);
  const [attempt, setAttempt] = useState(0);
  return (
    <ErrorBoundary
      key={attempt}
      message="This country profile could not load. Other countries and the map are still available."
      onRetry={() => {
        const next = lazy(PROFILE_LOADERS[profileKey]);
        PROFILE_CONTENT[profileKey] = next;
        setContent(() => next);
        setAttempt(value => value + 1);
      }}
    >
      <Content />
    </ErrorBoundary>
  );
}

export default function CountryProfilesPage() {
  return (
    <div className="view" data-page="country-profiles">
      <PageHero />

      <section className="country-profiles-directory" id="dmfas-where" data-spacing="directory">
        <div className="wrap">
          <DmfasMap id="dmfas-map" intro={DIRECTORY_INTRO} />
        </div>
      </section>
      <section
        className="country-profiles-directory"
        id="dmfas-country-profiles"
        aria-labelledby="dmfas-country-profiles-title"
        data-spacing="profiles"
      >
        <div className="wrap country-profiles-revised">
          <h2 id="dmfas-country-profiles-title">Selected country profiles</h2>
          <p>
            These eight countries illustrate different stages of cooperation: first installations, established debt
            systems and preparations for DMFAS 7. They’re featured because the available country reports provide fuller
            information on their experience, results and next steps.
          </p>
          <ProfileNavigation />
          {profiles.map(({ key }) => {
            return (
              <CountryProfile key={key} profileKey={key}>
                <RetryableProfile profileKey={key} />
              </CountryProfile>
            );
          })}
        </div>
      </section>
    </div>
  );
}
