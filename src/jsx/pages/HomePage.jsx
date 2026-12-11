import useIsVisible from '@unctad-infovis/general-tools/helpers/UseIsVisible.js';
import HomeHero from '../components/HomeHero.jsx';
import SectionReveal from '../components/SectionReveal.jsx';
import { useSite } from '../components/SiteContext.jsx';
import AudienceCards from './home/AudienceCards.jsx';
import DebtChallenge from './home/DebtChallenge.jsx';
import DebtResponse from './home/DebtResponse.jsx';
import ImpactStories from './home/ImpactStories.jsx';
import ProgrammeResponse from './home/ProgrammeResponse.jsx';
import Results from './home/Results.jsx';
import SupportProgramme from './home/SupportProgramme.jsx';
import './HomePage.css';

export default function HomePage() {
  const { preview, pageUrl } = useSite();
  const [barsRef, barsVisible] = useIsVisible(0.25);
  return (
    <div className="view" data-page="home">
      {preview && <HomeHero />}
      <SectionReveal>
        <DebtChallenge barsRef={barsRef} barsVisible={barsVisible} />
      </SectionReveal>
      <SectionReveal>
        <ProgrammeResponse />
      </SectionReveal>
      <SectionReveal>
        <Results />
      </SectionReveal>

      <SectionReveal>
        <AudienceCards pageUrl={pageUrl} />
      </SectionReveal>
      <SectionReveal>
        <ImpactStories />
      </SectionReveal>
      <SectionReveal>
        <SupportProgramme pageUrl={pageUrl} />
      </SectionReveal>
      <SectionReveal>
        <DebtResponse pageUrl={pageUrl} />
      </SectionReveal>
    </div>
  );
}
