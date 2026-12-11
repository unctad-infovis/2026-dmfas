import RingChart from '@unctad-infovis/chart-tools/RingChart.jsx';
import UnitChart from '@unctad-infovis/chart-tools/UnitChart.jsx';
import useIsVisible from '@unctad-infovis/general-tools/helpers/UseIsVisible.js';
import './Results.css';

const results = [
  {
    id: 'records',
    value: '95%',
    scope: 'of user countries',
    title: 'A fuller picture of external debt',
    description:
      'DMFAS user countries with comprehensive records of government and government-guaranteed external debt at the end of 2025.',
    benefit: 'That helps debt offices see their obligations to overseas creditors and plan for repayments.'
  },
  {
    id: 'reporting',
    value: '46',
    scope: 'of 64 user countries',
    title: 'Countries making debt figures public',
    description:
      'Countries published a debt statistics bulletin – a public account of what they owe and how their debt is changing.',
    benefit: 'It gives citizens, lenders and policymakers information they can examine and use.'
  },
  {
    id: 'skills',
    value: '643',
    scope: 'one third were women',
    title: 'Debt officers trained in 2025',
    benefit:
      'They learned to run DMFAS and validate, publish and analyse their country’s debt data, so the skills stay in the debt office.'
  }
];
function ResultVisual({ id }) {
  if (id === 'records')
    return (
      <RingChart
        percentage={95}
        svgProps={{ className: 'rv6-ring', viewBox: '0 0 120 120', 'aria-hidden': true }}
        backgroundClass="bg"
        foregroundClass="fg"
      />
    );
  if (id === 'reporting')
    return (
      <UnitChart
        total={64}
        active={46}
        containerProps={{
          className: 'rv6-squares',
          role: 'img',
          'aria-label': '46 of 64 user countries published debt statistics bulletins'
        }}
        renderUnit={(active, index) => (
          <i className={active ? 'on' : ''} style={{ '--unit-delay': `${index * 8}ms` }} />
        )}
      />
    );
  return (
    <UnitChart
      total={12}
      activeIndices={[0, 3, 6, 9]}
      containerProps={{
        className: 'rv6-people',
        role: 'img',
        'aria-label': 'One third of the officers trained were women'
      }}
      renderUnit={(active, index) => (
        <svg
          viewBox="0 0 24 40"
          className={active ? 'on' : ''}
          style={{ '--unit-delay': `${index * 45}ms` }}
          aria-hidden="true"
        >
          <circle cx="12" cy="7" r="6" />
          <path d="M3 19a9 9 0 0 1 18 0v11h-4v10H7V30H3z" />
        </svg>
      )}
    />
  );
}
function ResultCard({ result }) {
  const [ref, visible] = useIsVisible(0.3);
  return (
    <article ref={ref} className={`rv6${visible ? ' result-in-view' : ''}`}>
      <div className="rv6-vis">
        <ResultVisual id={result.id} />
      </div>
      <div className="rv6-num">
        {result.value}
        <small>{result.scope}</small>
      </div>
      <h3>{result.title}</h3>
      {result.description && <p>{result.description}</p>}
      <p className="result-meaning">{result.benefit}</p>
    </article>
  );
}
export default function Results() {
  return (
    <section id="dmfas-gain">
      <div className="wrap">
        <div className="eyebrow">What countries gain</div>
        <h2>The results start in the debt office</h2>
        <p className="lead">
          Better records show governments what they owe. Published figures let others scrutinize it. Trained national
          teams keep that work going.
        </p>
        <div className="results-v6">
          {results.map(result => (
            <ResultCard key={result.id} result={result} />
          ))}
        </div>
      </div>
    </section>
  );
}
