import HeroPhoto from './HeroPhoto.jsx';
import { useSite } from './SiteContext.jsx';
import './Hero.css';
import './PageHero.css';

export function CompactHeader({ homeUrl = '/dmfas' }) {
  return (
    <section aria-label="DMFAS" className="hero dbanner2">
      <HeroPhoto position="70% 18%" />
      <div aria-hidden="true" className="chev">
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div className="wrap">
        <a className="lockup-link" href={homeUrl}>
          <div className="lockup">
            <span aria-hidden="true" className="bar"></span>
            <span>
              <span>
                Debt Management and
                <br />
                Financial Analysis System
              </span>
              <b>DMFAS</b>
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}

export default function PageHero() {
  const { preview } = useSite();
  return preview ? <CompactHeader /> : null;
}
