import HeroPhoto from './HeroPhoto.jsx';
import './Hero.css';
import './HomeHero.css';

export default function HomeHero() {
  return (
    <section aria-labelledby="dmfas-h1" className="hero">
      <HeroPhoto position="62% 40%" label="Two professionals working with a laptop and tablet in a data centre" />
      <div aria-hidden="true" className="chev">
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div className="wrap">
        <div className="hero-title-group">
          <h1 id="dmfas-h1" tabIndex={-1}>
            Debt Management and
            <br />
            Financial Analysis System
          </h1>
          <div className="hero-dmfas">
            <b>DMFAS</b>
          </div>
        </div>
        <p className="tagline">Reliable debt data. Stronger national capacity. Better-informed decisions.</p>
        <div className="hero-actions">
          <a className="sbtn red" href="#dmfas-support">
            Why support DMFAS
          </a>
          <a
            className="hero-subscribe"
            href="https://unctad.org/subscribe"
            aria-label="Subscribe to DMFAS and UNCTAD debt news"
            title="Get DMFAS and UNCTAD debt news in your inbox"
          >
            Subscribe
          </a>
        </div>
      </div>
    </section>
  );
}
