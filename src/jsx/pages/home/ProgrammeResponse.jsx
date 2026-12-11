import RollingNumberStat from '@unctad-infovis/general-tools/components/RollingNumberStat.jsx';
import DmfasMap from '../../components/DmfasMap.jsx';
import RollingNumber from '../../components/RollingNumber.jsx';
import './ProgrammeResponse.css';

export default function ProgrammeResponse() {
  return (
    <section aria-labelledby="dmfas-response-title" className="pale programme-solution">
      <div className="wrap">
        <div className="eyebrow">The DMFAS response</div>
        <div className="challenge-intro">
          <h2 id="dmfas-response-title">The system to record debt. The skills to manage it.</h2>
          <div>
            <p className="lead">
              Governments need to know what they owe and when payments fall due. Lenders need to judge whether they can
              repay. DMFAS combines debt management software, training and advice so countries can build reliable
              records and use them.
            </p>
            <p>
              National institutions own the data and make the decisions. The Programme provides the tools, skills and
              continuing support to make those improvements last.
            </p>
          </div>
        </div>
        <section aria-labelledby="dmfas-how-dmfas-helps" className="dmfas-help-group programme-subsection">
          <h3 className="dmfas-h3 programme-subtitle" id="dmfas-how-dmfas-helps">
            How DMFAS helps
          </h3>
          <div className="office-path">
            <div>
              <h4>Bring debt records together</h4>
              <p>
                DMFAS records loans, debt securities and other obligations, showing what is owed, to whom and when
                payments fall due.
              </p>
            </div>
            <div>
              <h4>Keep the data reliable</h4>
              <p>
                Debt information is also held in other government systems, such as the treasury’s payment system and the
                register of government bonds. DMFAS links to them, so figures pass across automatically and nothing has
                to be copied by hand. Training and clear procedures help officers keep the records accurate.
              </p>
              <p>24 institutions in 19 countries already link DMFAS to treasury or auction systems.</p>
            </div>
            <div>
              <h4>Turn records into decisions</h4>
              <p>
                Reporting and analysis tools help officers track payments, publish debt figures and prepare data for
                debt strategies.
              </p>
            </div>
          </div>
        </section>
        <section className="programme-subsection programme-subsection--reach" aria-labelledby="dmfas-where-dmfas-works">
          <h3 className="dmfas-h3 programme-subtitle" id="dmfas-where-dmfas-works">
            Where DMFAS works
          </h3>
          <h4 className="reach-history-heading">Supporting developing countries since 1981</h4>
          <p className="reach-intro">
            <strong>Data as of October 2026</strong>
          </p>
          <div className="reach-map-layout">
            <section className="reach-figures" aria-label="DMFAS reach, October 2026">
              <RollingNumberStat value={64} label="countries use DMFAS" duration={1000} showArrow={false} />
              <RollingNumberStat value={85} label="national institutions use DMFAS" duration={1000} showArrow={false} />
              <RollingNumberStat
                value={50}
                prefix="over "
                suffix="%"
                label="of the world’s least developed countries use DMFAS"
                duration={1000}
                showArrow={false}
              />
            </section>
            <aside className="reach-debt-context" aria-labelledby="dmfas-reach-debt-title">
              <h4 id="dmfas-reach-debt-title">Debt in DMFAS user countries</h4>
              <div className="reach-debt-figures">
                <div>
                  <p className="reach-debt-value">
                    <RollingNumber value={4.3} decimals={1} prefix="$" suffix=" trillion" />
                  </p>
                  <p>Public debt owed by 60 user countries with available data (2025).</p>
                </div>
                <div>
                  <p className="reach-debt-value">$1 in every $8</p>
                  <p>of developing countries’ public debt is owed by DMFAS user countries.</p>
                </div>
              </div>
            </aside>
            <DmfasMap deferLoading id="dmfas-home-map" showLegendCounts={false} showSources={false} />
          </div>
        </section>
      </div>
    </section>
  );
}
