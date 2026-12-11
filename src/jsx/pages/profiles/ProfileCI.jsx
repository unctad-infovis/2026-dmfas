import {
  ContactPrompt,
  CoverageTable,
  DebtSection,
  ProfileGroup,
  ProfileSection,
  Source,
  Timeline,
  TimelineItem
} from '../../components/ProfileBlocks.jsx';
import ProfileSummary from '../../components/ProfileSummary.jsx';

export default function ProfileCI() {
  return (
    <>
      <ProfileSummary countryKey="ci" />
      <div className="profile-reader">
        <ProfileGroup country="ci" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              Côte d’Ivoire’s Ministry of Finance has used DMFAS since 1998. It keeps a complete record of external and
              domestic debt, and its debt records already connect to the treasury. A project signed in 2026 covers the
              move to DMFAS 7, training on contingent liabilities, certification and a link to cash management.
              Installation is planned between the end of 2026 and 2027.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <p>
              <b>Ministry of Finance</b>
              <br />
              Using DMFAS since 1998
            </p>
            <p>DMFAS 7 project under way. Installation timing is a reported plan.</p>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="ci" part="debt">
          <ProfileSection title="Debt coverage and reporting">
            <p>
              Coverage snapshot: 2025. Upgrade activities: 2026. “Not yet” describes the reported position, rather than
              a current assessment.
            </p>
            <CoverageTable>
              <tr>
                <th scope="row">External and domestic government debt</th>
                <td>Recorded</td>
              </tr>
              <tr>
                <th scope="row">Debt statistics bulletin</th>
                <td>Published</td>
              </tr>
              <tr>
                <th scope="row">Debt portfolio review</th>
                <td>Produced</td>
              </tr>
              <tr>
                <th scope="row">Procedures manual</th>
                <td>In place</td>
              </tr>
              <tr>
                <th scope="row">Disaster recovery</th>
                <td>In place</td>
              </tr>
              <tr>
                <th scope="row">DMFAS 7</th>
                <td>In preparation, 2026</td>
              </tr>
              <tr>
                <th scope="row">Treasury interface</th>
                <td>Operational; cash-management link in development</td>
              </tr>
            </CoverageTable>
          </ProfileSection>
          <DebtSection country="ci" subtitle="Selected years · 2026 is an IMF projection">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
          </DebtSection>
        </ProfileGroup>
        <ProfileGroup country="ci" part="support">
          <ProfileSection title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="1998">The Ministry of Finance starts using DMFAS.</TimelineItem>
              <TimelineItem date="2025">
                External and domestic debt records, a statistics bulletin, portfolio review, procedures and disaster
                recovery arrangements are in place.
              </TimelineItem>
              <TimelineItem date="2026">
                A project is signed for DMFAS 7, training, certification and links with national financial systems.
              </TimelineItem>
              <TimelineItem date="June 2026">
                Abidjan hosts a regional debt-strategy workshop with 46 participants from 22 countries.
              </TimelineItem>
              <TimelineItem date="End 2026–2027">DMFAS 7 installation is planned.</TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <ul className="chev-list">
              <li>Move the established DMFAS 6 database to DMFAS 7.</li>
              <li>Deliver the project’s training on contingent liabilities and certification.</li>
              <li>Complete the cash-management interface alongside the existing treasury connection.</li>
            </ul>
            <p>Priorities identified in the country profile. </p>
            <ContactPrompt label="Discuss support" />
          </ProfileSection>
        </ProfileGroup>
      </div>
    </>
  );
}
