import './DebtResponse.css';
export default function DebtResponse({ pageUrl }) {
  return (
    <section id="dmfas-debt-work">
      <div className="wrap hub-link">
        <div>
          <div className="eyebrow">Part of UNCTAD’s work on debt</div>
          <h2>One part of a wider response to debt</h2>
          <p className="lead">
            DMFAS is the practical, country-level part of UNCTAD’s wider response to debt: analysis to inform policy, a
            stronger collective voice for borrowing countries, and support for national debt offices.
          </p>
          <div className="debt-pillars">
            <div>
              <b>Understand the debt crisis</b>
              <span>
                <a href="https://unctad.org/publication/world-of-debt">A World of Debt annual report</a>
              </span>
              <p className="debt-route-description">Global analysis of public debt and its impact on development.</p>
            </div>
            <div>
              <b>Strengthen countries’ voice</b>
              <span>
                <a href="https://unctad.org/topic/debt-and-finance/borrowers-platform">The Borrowers’ Platform</a>
              </span>
            </div>
            <div>
              <b>Support national debt offices</b>
              <span>
                <a href={pageUrl('about')}>DMFAS software, training and advice</a>
              </span>
            </div>
            <div>
              <b>Bring debt managers together</b>
              <span>
                <a href="https://unctad.org/meeting/international-debt-management-conference-15th-session">
                  International Debt Management Conference
                </a>
              </span>
              <p className="debt-route-description">Every two years.</p>
            </div>
          </div>
          <a className="sbtn" href="https://unctad.org/topic/debt-and-finance">
            Explore our work on debt
          </a>
        </div>
      </div>
    </section>
  );
}
