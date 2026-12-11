import './theme.css';
import HomeHero from './components/HomeHero.jsx';
import { CompactHeader } from './components/PageHero.jsx';
import { isPlainLeftClick, scrollBehavior } from './helpers/dom.js';
import { mountEntry } from './helpers/mountEntry.jsx';
import { safeUrl, withAnchor } from './helpers/Parameters.js';

mountEntry('app-root-2026-dmfas-header', params => {
  const homeUrl = safeUrl(params.url_home, '/dmfas');
  // "Support" links scroll to the section when the home body is on this page, otherwise open the home page there.
  const handleSupportClick = event => {
    const link = event.target.closest('a[href="#dmfas-support"]');
    if (!link || !isPlainLeftClick(event)) return;
    event.preventDefault();
    const target = document.getElementById('dmfas-support');
    if (target) target.scrollIntoView({ behavior: scrollBehavior() });
    else location.assign(withAnchor(homeUrl, 'dmfas-support'));
  };
  return (
    <div className="app" onClickCapture={handleSupportClick}>
      <div className="view" data-page="home">
        {params.variant === 'compact' ? <CompactHeader homeUrl={homeUrl} /> : <HomeHero />}
      </div>
    </div>
  );
});
