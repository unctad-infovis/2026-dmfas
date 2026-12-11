import ProportionalBars from '@unctad-infovis/chart-tools/ProportionalBars.jsx';
import debtComparison from '../../../data/debt-comparison.json';
import DotGrid from '../../components/DotGrid.jsx';
import './DebtChallenge.css';

export default function DebtChallenge({ barsRef, barsVisible }) {
  return (
    <section className="debt-challenge" id="dmfas-why">
      <div className="wrap">
        <div className="challenge-intro">
          <h2>High debt costs put development at risk.</h2>
          <div>
            <p className="lead">
              Borrowing helps countries invest in people and their future. But rapid increases in the cost of servicing
              debt can undermine its sustainability and put those gains at risk.
            </p>
            <p>Economic shocks add to the pressure.</p>
            <p>
              Governments need reliable debt information, and the skills to use it, to anticipate payments, understand
              risks and protect their ability to invest.
            </p>
          </div>
        </div>
        <div className="debt-scale">
          <div className="debt-people">
            <div className="debt-people-num">
              <strong>
                3.7 <span>billion</span>
              </strong>
              <p>people live in countries that spend more on interest payments than on either health or education.</p>
            </div>
            <DotGrid
              className="people-grid"
              label="3.7 billion people, close to 45 per cent of the world's population."
              total={100}
              filled={45}
            />
            <p className="people-note">
              {
                "Each dot stands for 1% of the world's population (8.2 billion in 2025, UN DESA World Population Prospects 2024)."
              }
            </p>
          </div>
          <div className={`debt-bars${barsVisible ? ' is-inview' : ''}`} ref={barsRef}>
            <h3 className="chart_header_title">Public debt and what it costs, 2025</h3>
            <ProportionalBars
              data={debtComparison}
              max={111}
              classes={{ label: 'lbl', track: 'track', bar: 'bar', value: 'val', inside: 'in', outside: 'out' }}
            />
            <p className="chart-note">Bar lengths are proportional to the dollar amounts.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
