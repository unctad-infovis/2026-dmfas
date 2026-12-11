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

export default function ProfileKG() {
  const { pageUrl } = useSite();
  return (
    <>
      <ProfileSummary countryKey="kg" />
      <div className="profile-reader">
        <ProfileGroup country="kg" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              The Kyrgyz Republic completed the conversion of its historical debt data into DMFAS in 2025. Swiss support
              helped the Ministry of Finance combine a new system with training, procedures and portfolio analysis.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <ul className="institution-list">
              <InstitutionItem name="Ministry of Finance" note="Using DMFAS since 2021" />
            </ul>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="kg" part="debt">
          <DebtSection country="kg" subtitle="Selected years · 2000–2025" id="dmfas-kg-debt">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
            <p className="chart-context">Debt is shown relative to the size of the economy. </p>
          </DebtSection>
          <ProfileSection id="dmfas-kg-coverage" title="Debt coverage and reporting">
            <p>What the national debt office records, publishes and has in place to support reliable information.</p>
            <p>Results and project status reported for 2025.</p>
            <CoverageTable>
              <tr>
                <th scope="row">Historical debt data</th>
                <StatusCell status="Converted in 2025">
                  <p>The debt office brings its debt history into one system.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Central government debt</th>
                <StatusCell status="Recording and reporting strengthened">
                  <p>The Ministry reports comprehensive recording and timely reporting.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Debt portfolio analysis</th>
                <StatusCell status="Workshops held in 2025">
                  <p>First and follow-up workshops help staff assess the portfolio.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Treasury system connection</th>
                <StatusCell status="Requirements analysed in 2025">
                  <p>The connection is planned.</p>
                </StatusCell>
              </tr>
            </CoverageTable>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="kg" part="support">
          <ProfileSection id="dmfas-kg-cooperation" title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="2021">The Kyrgyz Republic joins the DMFAS user community.</TimelineItem>
              <TimelineItem date="2023">
                DMFAS 6 installation and training support the move from the previous system.
              </TimelineItem>
              <TimelineItem date="2025">
                Historical data conversion is completed. Portfolio analysis workshops are held and requirements for a
                Treasury connection are analysed.
              </TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <p>
              Build on the completed historical database and portfolio analysis workshops, and progress the planned
              connection with the Treasury system.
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
