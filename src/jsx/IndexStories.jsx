import './theme.css';
import { mountEntry } from './helpers/mountEntry.jsx';
import { defaultPageUrl, safeUrl, withAnchor } from './helpers/Parameters.js';
import { StoryCards } from './pages/home/ImpactStories.jsx';

// The home page's impact story cards alone (no heading, quotes or section background). Cards link to the country profiles page.
mountEntry('app-root-2026-dmfas-stories', params => {
  const profilesUrl = safeUrl(params.url_country_profiles, defaultPageUrl('country-profiles'));
  return (
    <div className="app">
      <StoryCards profileHref={key => withAnchor(profilesUrl, `dmfas-profile-${key}`)} />
    </div>
  );
});
