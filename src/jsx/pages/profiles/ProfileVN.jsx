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

export default function ProfileVN() {
  return (
    <>
      <ProfileSummary countryKey="vn" />
      <div className="profile-reader">
        <ProfileGroup country="vn" part="overview" title="Overview">
          <ProfileSection>
            <p className="lead">
              Viet Nam’s Ministry of Finance has used DMFAS since 1996 and already records external and domestic
              government debt, publishes a debt statistics bulletin and reviews its debt portfolio. Rather than
              upgrading step by step, it’s moving straight from DMFAS 5.3 to DMFAS 7. Data conversion began in May 2026,
              and installation is planned for the end of 2026.
            </p>
          </ProfileSection>
          <ProfileSection title="At a glance">
            <p>
              <b>Ministry of Finance</b>
              <br />
              Using DMFAS since 1996
            </p>
            <p>DMFAS 7 project under way. Installation timing is a reported plan.</p>
          </ProfileSection>
        </ProfileGroup>
        <ProfileGroup country="vn" part="debt">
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
                <td>Not yet in place</td>
              </tr>
              <tr>
                <th scope="row">DMFAS 7</th>
                <td>In preparation, 2026</td>
              </tr>
            </CoverageTable>
          </ProfileSection>
          <DebtSection country="vn" subtitle="Selected years · 2026 is an IMF projection">
            <Source label="Source: ">IMF World Economic Outlook, October 2026.</Source>
          </DebtSection>
        </ProfileGroup>
        <ProfileGroup country="vn" part="support">
          <ProfileSection title="Working with DMFAS">
            <Timeline>
              <TimelineItem date="1996">The Ministry of Finance starts using DMFAS.</TimelineItem>
              <TimelineItem date="2017">
                UNCTAD and the Government sign a memorandum on debt and development finance strategies.
              </TimelineItem>
              <TimelineItem date="2026">The country prepares a direct move from DMFAS 5.3 to DMFAS 7.</TimelineItem>
              <TimelineItem date="May 2026">Debt-data conversion and clean-up begin.</TimelineItem>
              <TimelineItem date="End 2026">Installation is planned.</TimelineItem>
            </Timeline>
          </ProfileSection>
          <ProfileSection title="Next steps">
            <ul className="chev-list">
              <li>Finish converting and checking the database.</li>
              <li>Train users on the newest software.</li>
              <li>Establish disaster recovery arrangements for the debt database.</li>
            </ul>
            <p>Priorities identified in the country profile. </p>
            <ContactPrompt label="Discuss support" />
          </ProfileSection>
        </ProfileGroup>
      </div>
    </>
  );
}
