import { useEffect, useState } from 'react';
import { scrollBehavior } from '../helpers/dom.js';
import './PageTop.css';

// One page-wide button, rendered by the page body (Home or Country profiles). The DMFAS header is a
// separate embed, so a position: fixed button spans both; it appears once the reader scrolls past the
// first screen and returns focus and scroll to the header when present, otherwise to this app.
const PageTop = ({ appRef }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Read scroll position at most once per frame; React skips the render when visibility is unchanged.
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight * 0.75);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const handleClick = () => {
    const target = document.getElementById('app-root-2026-dmfas-header') || appRef.current;
    target?.querySelector('h1, h2')?.focus({ preventScroll: true });
    target?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  };

  return (
    <button
      aria-label="Back to top"
      className={`page_top${visible ? ' page_top--visible' : ''}`}
      onClick={handleClick}
      tabIndex={visible ? 0 : -1}
      type="button"
    >
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.5"
        viewBox="0 0 24 24"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
};

export default PageTop;
