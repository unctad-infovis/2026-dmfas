import useIsVisible from '@unctad-infovis/general-tools/helpers/UseIsVisible.js';
import { useCallback, useLayoutEffect, useState } from 'react';
import { prefersReducedMotion, useFinishAnimation } from '../helpers/dom.js';
import './SectionReveal.css';
/** Reveal below-fold sections once, using the shared visibility observer. */
export default function SectionReveal({ children }) {
  const supported = typeof IntersectionObserver !== 'undefined';
  const [setNode, visible, node] = useIsVisible(0);
  const [armed, setArmed] = useState(false);
  const [forced, setForced] = useState(false);
  useLayoutEffect(() => {
    if (node) setArmed(!prefersReducedMotion() && node.getBoundingClientRect().top >= innerHeight);
  }, [node]);
  useFinishAnimation(useCallback(() => setForced(true), []));
  return (
    <div
      ref={supported ? setNode : null}
      data-scroll-reveal=""
      className={armed && !visible && !forced ? 'reveal-wait' : undefined}
      onFocusCapture={() => setForced(true)}
    >
      {children}
    </div>
  );
}
