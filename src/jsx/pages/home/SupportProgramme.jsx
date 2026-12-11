import ContactPrompt from '../../components/ContactPrompt.jsx';
import DonorLogos from '../../components/DonorLogos.jsx';
import DotGrid from '../../components/DotGrid.jsx';
import { asset } from '../../helpers/asset.js';
import './SupportProgramme.css';

export default function SupportProgramme({ pageUrl }) {
  return (
    <section className="funding-home" id="dmfas-support">
      <div className="wrap">
        <div className="eyebrow">Why support DMFAS now</div>
        <h2>Help more countries build lasting debt management capacity</h2>
        <p className="strategy-intro">
          The{' '}
          <a href="https://unctad.org/dmfas/system/files/client-area/dmfas-programme-strategic-plan-2025-2028-23-april-2026.pdf">
            DMFAS Strategic Plan 2025–2028
          </a>{' '}
          sets three priorities:
        </p>
        <div className="strategy-priorities">
          <div className="strategy-priority">
            <span aria-hidden="true" className="priority-number">
              1
            </span>
            <h3>Modern debt systems</h3>
            <p>Build reliable records and procedures that meet international standards.</p>
          </div>
          <div className="strategy-priority">
            <span aria-hidden="true" className="priority-number">
              2
            </span>
            <h3>Skilled national teams</h3>
            <p>Equip debt officers to use the software and interpret its data.</p>
          </div>
          <div className="strategy-priority">
            <span aria-hidden="true" className="priority-number">
              3
            </span>
            <h3>Transparency and accountability</h3>
            <p>Help countries publish reliable debt information and use it in decisions.</p>
          </div>
        </div>
        <p className="funding-support-line funding-support-solo">
          Your support can help the Programme deliver its 2025–2028 priorities.
        </p>
        <div className="funding-ways">
          <h3 className="dmfas-h3">Where your support goes</h3>
          <ul className="support-chevron-list">
            <li>
              <strong>Reliable debt data</strong>
              <p>
                Support pays for DMFAS 7 installations, staff training and links to treasury systems, so debt offices
                keep complete, checked records. 95% of user countries hold comprehensive records of their external debt.
              </p>
            </li>
            <li>
              <strong>Debt figures the public can see</strong>
              <p>
                Countries publish what they owe and how it’s changing. 46 user countries publish a debt statistics
                bulletin.
              </p>
            </li>
            <li>
              <strong>Better borrowing decisions</strong>
              <p>
                Debt offices use their records to plan borrowing and assess risk. 41 of 48 countries with a medium-term
                debt strategy built it on DMFAS data.
              </p>
            </li>
          </ul>
          <p className="funding-support-line">
            Fund a country’s project or the Programme’s shared work through the multi-donor trust fund.
          </p>
          <ContactPrompt label="Discuss support for DMFAS" />
        </div>
        <div className="funding-comparison">
          <aside className="dmfas-donor-panel donor-thanks">
            <h3>Thanks to our donors</h3>
            <p>
              France, Germany, Ireland, the Netherlands, Switzerland and the European Union support the Programme. In
              2025, the European Union signed a new three-year agreement with the Programme.
            </p>
            <DonorLogos />
            <p>
              <a href={pageUrl('donors-partners', 'support-options')}>See how donors support DMFAS →</a>
            </p>
          </aside>
        </div>
        <div className="funding-next-phase phase-v6">
          <div className="phase-v6-head">
            <div className="phase-v6-seven" aria-hidden="true">
              7
            </div>
            <div className="phase-v6-copy">
              <div className="eyebrow">The next phase · DMFAS 7</div>
              <h3 className="dmfas-h3">More complex debt. A clearer view.</h3>
              <p className="funding-complexity">
                Debt portfolios are becoming more complex as countries use more types of borrowing and track obligations
                across public institutions.
              </p>
              <p>
                Launched in March 2025, DMFAS 7 brings wider coverage, simpler reporting and stronger security. Each
                country’s move combines data preparation, installation and training.
              </p>
              <a className="sbtn" href={pageUrl('debt-offices', 'software')}>
                Explore the newest software
              </a>
            </div>
            <figure className="screen-figure phase-v6-screen">
              <div className="phase-v6-frame">
                <span className="phase-v6-bar" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <img
                  alt="The DMFAS 7 management dashboard with widgets for the debt portfolio, debt ceiling, debt outstanding, projections, Debt-DQA and cost of debt"
                  decoding="async"
                  height={551}
                  loading="lazy"
                  src={asset('assets/img/dmfas-76fb90c9df4ebb.webp')}
                  width={1164}
                />
              </div>
              <figcaption>DMFAS 7 management dashboard · Illustrative screenshot</figcaption>
            </figure>
          </div>
          <div className="phase-v6-rollout">
            <div className="funding-phase-progress">
              <div className="rollout-number">
                <strong>4</strong>
                <span>
                  Countries with DMFAS 7 installed
                  <br />
                  October 2026
                </span>
              </div>
              <div className="rollout-number target">
                <strong>34</strong>
                <span>Countries targeted by the end of 2028</span>
              </div>
            </div>
            <DotGrid
              className="phase-v6-dots"
              label="4 of the 34 countries targeted by the end of 2028 have DMFAS 7 installed."
              total={34}
              filled={4}
            />
            <p className="phase-v6-dotnote">
              Each circle is one of the 34 countries targeted; filled circles have DMFAS 7 installed: Zambia, South
              Sudan, Rwanda and Mauritania.
            </p>
          </div>
        </div>
        <div className="funding-governance">
          <div className="eyebrow">A voice in the Programme</div>
          <h3 className="dmfas-h3">Help shape what comes next</h3>
          <p>
            Donors and user countries help guide DMFAS through the Advisory Group. Together, they review progress and
            advise on priorities and the Programme’s future direction.
          </p>
          <a className="sbtn" href={pageUrl('advisory-group')}>
            Explore the Advisory Group
          </a>
        </div>
      </div>
    </section>
  );
}
