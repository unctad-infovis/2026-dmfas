import { asset } from '../helpers/asset.js';
import { HERO_IMAGE } from '../helpers/constants.js';

/** The shared hero background photo; described when `label` is given, otherwise decorative. */
export default function HeroPhoto({ position, label }) {
  const style = { backgroundImage: `url(${asset(HERO_IMAGE)})`, backgroundPosition: position };
  return label ? (
    <div className="photo" style={style} role="img" aria-label={label} />
  ) : (
    <div aria-hidden="true" className="photo" style={style} />
  );
}
