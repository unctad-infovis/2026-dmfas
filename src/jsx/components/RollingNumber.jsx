import SharedRollingNumber from '@unctad-infovis/general-tools/components/RollingNumber.jsx';
import useIsVisible from '@unctad-infovis/general-tools/helpers/UseIsVisible.js';
import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion, useFinishAnimation } from '../helpers/dom.js';

// Keep the designer's single span, formatting and timing. The shared library
// owns counting and visibility; this adapter preserves print/motion fallbacks.
export default function RollingNumber({ value, decimals = 0, prefix = '', suffix = '' }) {
  const [animate, setAnimate] = useState(false);
  const [setNode, inView] = useIsVisible(0.4);
  useEffect(() => {
    setAnimate(!prefersReducedMotion() && 'IntersectionObserver' in window);
  }, []);
  useFinishAnimation(useCallback(() => flushSync(() => setAnimate(false)), []));
  return (
    <span role="img" ref={animate ? setNode : null} aria-label={prefix + value.toFixed(decimals) + suffix}>
      {prefix}
      {animate ? (
        <SharedRollingNumber
          key={`${value}:${decimals}`}
          target={value}
          duration={1000}
          decimals={decimals}
          inView={inView}
        />
      ) : (
        value.toFixed(decimals)
      )}
      {suffix}
    </span>
  );
}
