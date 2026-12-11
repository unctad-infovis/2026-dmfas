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

export default function ProfileSS() {
  const { pageUrl } = useSite();
  return (
    <>
      <ProfileSummary countryKey="ss" />
      <div className="profile-reader">
        <ProfileGroup country="ss" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              South Sudan moved from tracking loans in Excel to DMFAS 7 in September 2025. An African Development
              Bank-funded project combined installation with training, and creation of the debt database began the same
              year.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <ul className="institution-list">
              <InstitutionItem name="Ministry of Finance" note="Using DMFAS since 2025" />
            </ul>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="ss" part="debt">
          <DebtSection country="ss" id="dmfas-ss-debt">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
            <p className="chart-context">Debt is shown relative to the size of the economy. </p>
          </DebtSection>
          <ProfileSection id="dmfas-ss-coverage" title="Debt coverage and reporting">
            <p>What the national debt office records, publishes and has in place to support reliable information.</p>
            <p>Position reported in the Annual Report 2025, with planned activities shown separately.</p>
            <CoverageTable>
              <tr>
                <th scope="row">Dedicated debt system</th>
                <StatusCell status="Installed">
                  <p>DMFAS 7 replaces loan tracking in spreadsheets.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">National administrators and users</th>
                <StatusCell status="Trained">
                  <p>Ministry staff receive training to operate the system and record loans.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Debt database</th>
                <StatusCell status="Under way since 2025">
                  <p>Creation of the debt database began in 2025, alongside work on loan procedures and archiving.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">Data validation</th>
                <StatusCell status="Planned for 2027">
                  <p>Work to check the completeness and reliability of the database.</p>
                </StatusCell>
              </tr>
              <tr>
                <th scope="row">First debt statistics bulletin</th>
                <StatusCell status="Planned for 2027">
                  <p>A publication to make debt information available beyond the debt office.</p>
                </StatusCell>
              </tr>
            </CoverageTable>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="ss" part="support">
          <ProfileSection id="dmfas-ss-cooperation" title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="2024">
                The Government signs a technical assistance project with UNCTAD, funded by the African Development Bank.
              </TimelineItem>
              <TimelineItem date="September 2025">
                DMFAS 7 is installed. Administrators and users receive training.
              </TimelineItem>
              <TimelineItem date="2027 plan">
                Data validation and a first debt statistics bulletin are planned.
              </TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <p>
              Continue building the debt database and formalize procedures and archiving, ahead of data validation and a
              first debt statistics bulletin in 2027.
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
