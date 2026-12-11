import { asset } from '../helpers/asset.js';
import './StoryImage.css';

const widths = [400, 800, 1200];
// Match the four/two/one-column story grid, including its container padding and gaps.
const sizes =
  '(max-width: 640px) calc(100vw - 32px), (max-width: 767px) calc((100vw - 56px) / 2), (max-width: 1100px) calc((100vw - 72px) / 2), (max-width: 1346px) calc((100vw - 120px) / 4), 307px';
export default function StoryImage({ name, alt, position = 'center' }) {
  const base = `assets/img/stories/${name}`;
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={widths.map(width => `${asset(`${base}-${width}.webp`)} ${width}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src={asset(`${base}-800.jpg`)}
        alt={alt}
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
