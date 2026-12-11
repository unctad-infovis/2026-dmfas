import {
  ContactPrompt,
  CoverageTable,
  DebtSection,
  InstitutionItem,
  ProfileGroup,
  ProfileSection,
  Source,
  StatusCell,
  Timeline,
  TimelineItem
} from '../../components/ProfileBlocks.jsx';
import ProfileSummary from '../../components/ProfileSummary.jsx';
import { useSite } from '../../components/SiteContext.jsx';

export default function ProfileZM() {
  const { pageUrl } = useSite();
  return (
    <>
      <ProfileSummary countryKey="zm" />
      <div className="profile-reader">
        <ProfileGroup country="zm" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              Zambia became the first country to install DMFAS 7 in March 2025. Its Ministry of Finance records
              state-owned enterprise debt in the system, extending the information available to debt managers.
            </p>
            <p>
              The installation received support from the European Union, Germany and the Good Financial Governance
              programme implemented by GIZ.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <ul className="institution-list">
              <InstitutionItem name="Central bank" note="Using DMFAS since 1986" />
              <InstitutionItem name="Ministry of Finance" note="Using DMFAS since 1986" />
            </ul>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="zm" part="debt">
          <DebtSection country="zm" id="dmfas-zm-debt">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
            <p className="chart-context">Debt is shown relative to the size of the economy. </p>
          </DebtSection>
          <ProfileSection id="dmfas-zm-coverage" title="Debt coverage and reporting">
            <p>What the national debt office records, publishes and has in place to support reliable information.</p>
            <p>Coverage and publication: IMF assessment, 2025. System connections: DMFAS reporting, 2026.</p>
            <CoverageTable>
              <tr>
                <th scope="row">Central government debt</th>
                <StatusCell status="Recorded">
                  <p>A consolidated record of central government obligations.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">External debt guaranteed for state-owned enterprises</th>
                <StatusCell status="Partly covered">
                  <p>The IMF assessment covers six public corporations.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Debt statistics bulletin</th>
                <StatusCell status="Published quarterly">
                  <p>Published within two months of each quarter, making debt information available to the public.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Treasury and securities system connections</th>
                <StatusCell status="In progress in 2026">
                  <p>Work continues to connect debt records with other national financial systems.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Reconciliation with World Bank reporting</th>
                <StatusCell status="Aggregate differences minimal">
                  <p>
                    The IMF’s 2025 report found minimal aggregate differences for 2022–2023, while some differences in
                    individual records remained. Zambia’s authorities maintain the records, with World Bank support for
                    reconciliation.
                  </p>
                </StatusCell>
              </tr>
            </CoverageTable>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="zm" part="support">
          <ProfileSection id="dmfas-zm-cooperation" title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="1986">
                Cooperation begins with the Ministry of Finance and the central bank.
              </TimelineItem>
              <TimelineItem date="March 2025">
                The Ministry becomes the first institution to install DMFAS 7, with training for its national team.
              </TimelineItem>
              <TimelineItem date="2026">
                Support includes data validation, procedures and connections with other national financial systems.
              </TimelineItem>
              <TimelineItem date="2026">
                The Bank of Zambia signs its own DMFAS 7 project, funded by the central bank. Validation and procedures
                workshops accompany further system-linking work.
              </TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <p>
              Continue strengthening debt coverage, validating the data and connecting DMFAS with national financial
              systems.
            </p>
            <p>
              <a href={pageUrl('debt-offices', 'training')}>Training and advice for debt offices</a>
            </p>
            <ContactPrompt label="Discuss programme support" />
          </ProfileSection>
        </ProfileGroup>
      </div>
    </>
  );
}
