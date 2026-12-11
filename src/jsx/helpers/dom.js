import { useEffect } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const prefersReducedMotion = () => matchMedia(REDUCED_MOTION_QUERY).matches;
/** `scrollIntoView` behaviour that honours the reader's motion preference. */
export const scrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');

/** True for an unmodified primary-button click that no other handler has claimed. */
export const isPlainLeftClick = event =>
  !event.defaultPrevented && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;

/** Calls `finish` before printing and when the reader switches to reduced motion, so animations show final values. */
export function useFinishAnimation(finish) {
  useEffect(() => {
    const media = matchMedia(REDUCED_MOTION_QUERY);
    const changed = () => {
      if (media.matches) finish();
    };
    media.addEventListener('change', changed);
    window.addEventListener('beforeprint', finish);
    return () => {
      media.removeEventListener('change', changed);
      window.removeEventListener('beforeprint', finish);
    };
  }, [finish]);
}

/** Scrolls to the first element matching `selector` inside `root`, honouring the motion preference. */
export function scrollToSelector(selector, root = document) {
  root.querySelector(selector)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
}
