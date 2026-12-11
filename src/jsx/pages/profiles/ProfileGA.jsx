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

export default function ProfileGA() {
  return (
    <>
      <ProfileSummary countryKey="ga" />
      <div className="profile-reader">
        <ProfileGroup country="ga" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              Gabon has used DMFAS since 2001 and has the essentials in place, from full debt records to disaster
              recovery arrangements. A project signed in 2026 brings DMFAS 7, training and connections with national
              systems, and Gabon is helping to develop certification for debt officers. Installation is planned between
              the end of 2026 and 2027.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <p>
              <b>Ministry of Finance</b>
              <br />
              Using DMFAS since 2001
            </p>
            <p>DMFAS 7 project under way. Installation timing is a reported plan.</p>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="ga" part="debt">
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
                <td>Payment orders and reference data; further links planned</td>
              </tr>
            </CoverageTable>
          </ProfileSection>
          <DebtSection country="ga" subtitle="Selected years · 2026 is an IMF projection">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
          </DebtSection>
        </ProfileGroup>
        <ProfileGroup country="ga" part="support">
          <ProfileSection title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="2001">The Ministry of Finance starts using DMFAS.</TimelineItem>
              <TimelineItem date="2025">
                External and domestic debt, a bulletin, portfolio review, procedures and disaster recovery arrangements
                are in place.
              </TimelineItem>
              <TimelineItem date="2026">
                A new project covers DMFAS 7, training and connections with national systems.
              </TimelineItem>
              <TimelineItem date="2026">
                Data-validation and certification-development workshops support the debt office.
              </TimelineItem>
              <TimelineItem date="End 2026–2027">DMFAS 7 installation is planned.</TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <ul className="chev-list">
              <li>Complete the planned move to DMFAS 7.</li>
              <li>Build on Gabon’s contribution to developing certification for debt officers.</li>
              <li>Extend the treasury connection beyond payment orders and reference data.</li>
            </ul>
            <p>Priorities identified in the country profile. </p>
            <ContactPrompt label="Discuss support" />
          </ProfileSection>
        </ProfileGroup>
      </div>
    </>
  );
}
