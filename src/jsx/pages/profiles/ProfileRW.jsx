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

export default function ProfileRW() {
  const { pageUrl } = useSite();
  return (
    <>
      <ProfileSummary countryKey="rw" />
      <div className="profile-reader">
        <ProfileGroup country="rw" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              Rwanda was one of the first three countries to install DMFAS 7 in 2025. Its debt office reports a more
              intuitive interface and simpler reporting.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <p>
              <b>Ministry of Finance and Economic Planning</b>
              <br />
              Using DMFAS since 1990
            </p>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="rw" part="debt">
          <DebtSection country="rw" id="dmfas-rw-debt">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
            <p className="chart-context">Debt is shown relative to the size of the economy. </p>
          </DebtSection>
          <ProfileSection id="dmfas-rw-coverage" title="Debt coverage and reporting">
            <p>What the national debt office records, publishes and has in place to support reliable information.</p>
            <p>Coverage and reporting snapshot: 2025. DMFAS 7 installation: 2025.</p>
            <CoverageTable>
              <tr>
                <th scope="row">Central government external and domestic debt</th>
                <StatusCell status="Recorded">
                  <p>Both are covered in the DMFAS database.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Debt statistics bulletin</th>
                <StatusCell status="Published">
                  <p>The country makes debt statistics publicly available.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Procedures manual</th>
                <StatusCell status="In place">
                  <p>Written procedures support consistent work in the debt office.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Debt portfolio review</th>
                <StatusCell status="Not yet produced">
                  <p>Further scope to analyse the costs and risks of the debt portfolio.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Disaster recovery arrangements</th>
                <StatusCell status="Not yet in place">
                  <p>Arrangements are needed to restore the database after a serious system failure.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Treasury system connection</th>
                <StatusCell status="Not yet listed">
                  <p>No interface is listed in the country profile.</p>
                </StatusCell>
              </tr>
            </CoverageTable>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="rw" part="support">
          <ProfileSection id="dmfas-rw-cooperation" title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="1990">The Ministry of Finance begins using DMFAS.</TimelineItem>
              <TimelineItem date="November 2025">
                DMFAS 7 is installed, with training for system administrators and users.
              </TimelineItem>
              <TimelineItem date="2025 feedback">
                The debt office reports a more intuitive interface and simpler reporting.
              </TimelineItem>
              <TimelineItem date="September 2026">
                DMFAS participates in the public finance academy in Rwanda, on debt management in African transition
                states.
              </TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <p>
              Build on the debt database with portfolio analysis and arrangements to recover it after a system failure.
              These are areas identified in the country profile.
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
