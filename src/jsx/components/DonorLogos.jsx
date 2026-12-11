import { asset } from '../helpers/asset.js';
import './DonorLogos.css';

const donors = [
  {
    name: 'European Union',
    logos: [{ file: 'eu-logo', alt: 'Funded by the European Union', width: 3978, height: 901 }]
  },
  {
    name: 'France',
    logos: [
      {
        file: 'france-afd-logo',
        alt: 'France — Agence française de développement (AFD)',
        vector: true,
        width: 520,
        height: 230
      },
      {
        file: 'france-meae-logo',
        alt: 'France — Ministry for Europe and Foreign Affairs',
        vector: true,
        width: 301.3,
        height: 279.5
      }
    ]
  },
  {
    name: 'Germany',
    logos: [
      {
        file: 'germany-bmz-logo',
        alt: 'Germany — Federal Ministry for Economic Cooperation and Development (BMZ)',
        vector: true,
        width: 200.8,
        height: 81
      }
    ]
  },
  { name: 'Ireland', logos: [{ file: 'ireland-irish-aid-logo', alt: 'Ireland — Irish Aid', width: 863, height: 307 }] },
  {
    name: 'Netherlands',
    logos: [
      { file: 'netherlands-mfa-logo', alt: 'Netherlands — Ministry of Foreign Affairs', width: 2780, height: 1279 }
    ]
  },
  {
    name: 'Switzerland',
    logos: [
      {
        file: 'switzerland-seco-logo',
        alt: 'Switzerland — State Secretariat for Economic Affairs (SECO)',
        width: 816,
        height: 446
      }
    ]
  }
];
function DonorLogo({ logo }) {
  const base = `assets/img/donors/${logo.file}`;
  const image = (
    <img
      src={asset(base + (logo.vector ? '.svg' : '-480.png'))}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      loading="lazy"
      decoding="async"
    />
  );
  return logo.vector ? (
    image
  ) : (
    <picture>
      <source
        type="image/webp"
        srcSet={[240, 480].map(width => `${asset(`${base}-${width}.webp`)} ${width}w`).join(', ')}
        sizes="(max-width:600px) calc((100vw - 72px) / 2), (max-width:1000px) calc((100vw - 104px) / 3), 190px"
      />
      {image}
    </picture>
  );
}
export default function DonorLogos() {
  return (
    <ul className="donor-logo-grid">
      {donors.map(donor => (
        <li key={donor.name}>
          <div className={`donor-logo-frame${donor.logos.length > 1 ? ' donor-logo-pair' : ''}`}>
            {donor.logos.map(logo => (
              <DonorLogo key={logo.file} logo={logo} />
            ))}
          </div>
          <span>{donor.name}</span>
        </li>
      ))}
    </ul>
  );
}
