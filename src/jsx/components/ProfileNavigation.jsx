import { useRef } from 'react';
import profiles from '../../data/profiles.json';
import { asset } from '../helpers/asset.js';
import { useSite } from './SiteContext.jsx';
import './ProfileNavigation.css';

const KEYS = profiles.map(p => p.key);
const STEP = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** The original design's country selector: a grid of flag cards acting as tabs for the profile panels. */
export default function ProfileNavigation() {
  const { profile, preview, setProfile } = useSite();
  const listRef = useRef(null);
  function choose(key) {
    setProfile(key);
    history.replaceState(null, '', preview ? `#/country-profiles/profile-${key}` : `#dmfas-profile-${key}`);
  }
  // Arrow keys, Home and End move between countries and select them (roving tab stop).
  function onKeyDown(event) {
    const index = KEYS.indexOf(profile);
    let next;
    if (event.key in STEP) next = (index + STEP[event.key] + KEYS.length) % KEYS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = KEYS.length - 1;
    else return;
    event.preventDefault();
    choose(KEYS[next]);
    listRef.current.querySelector(`#dmfas-tab-${KEYS[next]}`)?.focus();
  }
  return (
    <div className="profile-navigation">
      <div className="country-tabs" role="tablist" aria-label="Country profiles" ref={listRef} onKeyDown={onKeyDown}>
        {profiles.map(({ key, name, tab }) => (
          <button
            key={key}
            id={`dmfas-tab-${key}`}
            type="button"
            role="tab"
            aria-selected={key === profile}
            aria-controls={`dmfas-profile-${key}`}
            tabIndex={key === profile ? 0 : -1}
            onClick={() => choose(key)}
          >
            <img
              alt=""
              aria-hidden="true"
              className="country-flag"
              height={30}
              src={asset(`assets/img/flags/${key}.svg`)}
              width={40}
            />
            <span className="country-tab-copy">
              <span>{name}</span>
              <small>{tab}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
