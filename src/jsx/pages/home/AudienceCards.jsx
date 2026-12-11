import { DMFAS_EMAIL } from '../../helpers/constants.js';
import './AudienceCards.css';

export default function AudienceCards({ pageUrl }) {
  return (
    <section className="pale next-steps" id="dmfas-take-action">
      <div className="wrap">
        <h2>Put stronger debt management within reach</h2>
        <div className="next-step-grid">
          <div>
            <p className="action-audience">Governments</p>
            <h3>Strengthen your debt office</h3>
            <p>Explore a new installation, an upgrade or training for your team.</p>
            <a className="sbtn" href={pageUrl('debt-offices')}>
              See what DMFAS offers
            </a>
            <div className="government-contact">
              <a
                className="sbtn"
                href={`mailto:${DMFAS_EMAIL}`}
                aria-label={`Start a conversation: email ${DMFAS_EMAIL}`}
              >
                <svg
                  className="contact-email-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  focusable="false"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 6 9 7 9-7" />
                </svg>
                <span>Start a conversation</span>
              </a>
            </div>
          </div>
          <div>
            <p className="action-audience">Donors and partners</p>
            <h3>Help more countries manage debt</h3>
            <p>Support the software, training and advice that help countries manage public debt.</p>
            <a className="sbtn red" href={pageUrl('donors-partners', 'support-options')}>
              See how to support DMFAS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
