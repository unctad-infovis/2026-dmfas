import ColumnChart from '@unctad-infovis/chart-tools/ColumnChart.jsx';
import countryDebtCharts from '../../data/country-debt-charts.json';
import './ProfileBlocks.css';

export { default as ContactPrompt } from './ContactPrompt.jsx';

// Shared building blocks for the country profiles. Each profile file keeps its own
// editorial text as JSX; these components own the repeated markup and class names.

/** A top-level profile part (overview, debt, support) that the section links jump to. */
export function ProfileGroup({ country, part, title, children }) {
  return (
    <section className="profile-group" tabIndex={-1} id={`dmfas-${country}-section-${part}`}>
      {title && <h3 className="dmfas-h3">{title}</h3>}
      {children}
    </section>
  );
}

/** A titled block inside a profile group. */
export function ProfileSection({ id, title, children }) {
  return (
    <section className="profile-section" id={id}>
      {title && <h3 className="dmfas-h3 profile-section-title">{title}</h3>}
      <div className="block-content">{children}</div>
    </section>
  );
}

/** "Debt over time": the country's IMF debt chart, followed by its source notes (children). */
export function DebtSection({ country, id, subtitle = 'Selected years · 2026 values are IMF projections', children }) {
  return (
    <section className="profile-section" id={id}>
      <div className="chart_header">
        <h3 className="dmfas-h3 profile-section-title chart_header_title">Debt over time</h3>
      </div>
      <div className="block-content">
        <figure className="country-debt-chart">
          <figcaption className="chart_header_subtitle">
            General government gross debt, % of GDP
            <br />
            <span>{subtitle}</span>
          </figcaption>
          <ColumnChart {...countryDebtCharts[country]} />
        </figure>
        {children}
      </div>
    </section>
  );
}

/** Source line; `label` (for example "Sources: ") is emphasised before the citation. */
export function Source({ label, children }) {
  return (
    <p className="srcl meta_row">
      {label && <em>{label}</em>}
      {children}
    </p>
  );
}

export function InstitutionItem({ name, note }) {
  return (
    <li>
      {name}
      <br />
      <span className="directory-date">{note}</span>
    </li>
  );
}

export function CoverageTable({ children }) {
  return (
    <div className="country-table-wrap">
      <table className="country-coverage">
        <thead>
          <tr>
            <th scope="col">Area</th>
            <th scope="col">Reported position</th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** Coverage cell with a status badge and optional explanation (children). */
export function StatusCell({ status, children }) {
  return (
    <td>
      <span className="country-status">{status}</span>
      {children}
    </td>
  );
}

export function Timeline({ children }) {
  return <ol className="dmfas-timeline">{children}</ol>;
}

export function TimelineItem({ date, children }) {
  return (
    <li className="dmfas-timeline-item">
      <span className="dmfas-timeline-date">{date}</span>
      <span aria-hidden="true" className="dmfas-timeline-dot"></span>
      <div className="dmfas-timeline-content">
        <p>{children}</p>
      </div>
    </li>
  );
}
