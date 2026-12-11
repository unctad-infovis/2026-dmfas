import {
  ContactPrompt,
  CoverageTable,
  DebtSection,
  ProfileGroup,
  ProfileSection,
  Source,
  StatusCell,
  Timeline,
  TimelineItem
} from '../../components/ProfileBlocks.jsx';
import ProfileSummary from '../../components/ProfileSummary.jsx';
import { useSite } from '../../components/SiteContext.jsx';

export default function ProfileMR() {
  const { pageUrl } = useSite();
  return (
    <>
      <ProfileSummary countryKey="mr" />
      <div className="profile-reader">
        <ProfileGroup country="mr" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              In 2026, Mauritania became the first country to install DMFAS 7 in French, building on cooperation that
              began in 1995. Training supports ministry users, including new staff.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <p>
              <b>Ministry of Finance</b>
              <br />
              Using DMFAS since 1995
            </p>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="mr" part="debt">
          <DebtSection country="mr" id="dmfas-mr-debt">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
            <p className="chart-context">Debt is shown relative to the size of the economy. </p>
          </DebtSection>
          <ProfileSection id="dmfas-mr-coverage" title="Debt coverage and reporting">
            <p>What the national debt office records, publishes and has in place to support reliable information.</p>
            <p>Coverage and reporting snapshot: 2025. The DMFAS 7 installation followed in 2026.</p>
            <CoverageTable>
              <tr>
                <th scope="row">Central government external debt</th>
                <StatusCell status="Recorded">
                  <p>External borrowing is recorded in DMFAS.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Central government domestic debt</th>
                <StatusCell status="Recorded in DMFAS 6">
                  <p>
                    Domestic debt was fully recorded in DMFAS 6 in 2025. It’s not yet in DMFAS 7, as the two systems are
                    running in parallel.
                  </p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Debt statistics bulletin</th>
                <StatusCell status="Published">
                  <p>The country makes debt statistics publicly available.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Debt portfolio review</th>
                <StatusCell status="Not yet produced">
                  <p>Further scope for analysis of the debt portfolio.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Procedures manual</th>
                <StatusCell status="Not yet in place">
                  <p>Written back-office procedures remain an area for further work.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Disaster recovery arrangements</th>
                <StatusCell status="Not yet in place">
                  <p>Arrangements are needed to restore the database after a serious system failure.</p>
                </StatusCell>
              </tr>
            </CoverageTable>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="mr" part="support">
          <ProfileSection id="dmfas-mr-cooperation" title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="1995">The Ministry of Finance begins using DMFAS.</TimelineItem>
              <TimelineItem date="2026">
                The Ministry installs the first French-language DMFAS 7 system, known as SYGADE 7.
              </TimelineItem>
              <TimelineItem date="2026">A project amendment adds training for new ministry staff.</TimelineItem>
              <TimelineItem date="May 2026">
                Ministry staff undertake basic training in SYGADE 7, the French version, with certificates at
                completion.
              </TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <p>
              Complete the move to DMFAS 7, including domestic debt, document procedures and strengthen recovery
              arrangements, alongside continued training.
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
