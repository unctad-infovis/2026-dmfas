import Quote from '@unctad-infovis/general-tools/components/Quote.jsx';
import StoryImage from '../../components/StoryImage.jsx';
import './ImpactStories.css';

const STORIES = [
  {
    image: 'zambia-trader',
    alt: 'A trader at a roadside fruit and vegetable stall',
    position: '48% 40%',
    kicker: 'Zambia · DMFAS 7',
    profile: 'zm',
    title: 'From default to recovery',
    text: 'The first country to install DMFAS 7, in March 2025, Zambia has begun recording state-owned enterprise debt in the system. In aggregate, its debt figures closely match World Bank reporting, a firmer basis for its debt restructuring.',
    more: 'See Zambia’s profile'
  },
  {
    image: 'south-sudan-portrait',
    alt: 'A woman outdoors in Rumbek, South Sudan',
    position: '62% 30%',
    kicker: 'South Sudan · DMFAS 7',
    profile: 'ss',
    title: 'From spreadsheets to a national debt system',
    text: 'Loans once tracked in Excel are being brought together in DMFAS 7, installed in 2025. Training is helping the debt office build the skills to record and check what the country owes.',
    more: 'See South Sudan’s profile'
  },
  {
    image: 'rwanda-tea-picker-ai-generated',
    alt: 'AI-generated illustration of a woman picking tea on a hillside plantation',
    position: '60% 35%',
    kicker: 'Rwanda · DMFAS 7',
    profile: 'rw',
    title: 'Simpler debt reporting',
    text: 'One of the first three countries to install DMFAS 7, in 2025. Its debt office points to a more intuitive interface and reports it can build and customize itself.',
    more: 'See Rwanda’s profile'
  },
  {
    image: 'mauritania-fishermen',
    alt: 'Fishermen in a painted wooden boat off Nouakchott, Mauritania',
    position: '55% 55%',
    kicker: 'Mauritania · DMFAS 7',
    profile: 'mr',
    title: 'The first DMFAS 7 in French',
    text: 'Building on cooperation that began in 1995, Mauritania became the first country to install DMFAS 7 in French, in 2026. Training is helping ministry staff, including new recruits, use the system.',
    more: 'See Mauritania’s profile'
  }
];

/** One impact story: photo, country and version, linked title, summary and a "see profile" cue. */
function StoryCard({ story, profileHref }) {
  return (
    <article className="story-card">
      <div className="story-card-photo">
        <StoryImage name={story.image} alt={story.alt} position={story.position} />
      </div>
      <div className="story-card-body">
        <p className="story-card-kicker">{story.kicker}</p>
        <h3 className="story-card-title">
          <a className="story-card-link" href={profileHref(story.profile)}>
            {story.title}
          </a>
        </h3>
        <p className="story-card-text">{story.text}</p>
        <p className="story-card-more" aria-hidden="true">
          <span>{story.more}</span>
          <span className="story-card-icon">→</span>
        </p>
      </div>
    </article>
  );
}

const previewProfile = key => `#/country-profiles/profile-${key}`;

/** The story cards and their photo credit; the standalone entry passes real Drupal profile URLs as profileHref. */
export function StoryCards({ profileHref = previewProfile }) {
  return (
    <>
      <div className="story-cards">
        {STORIES.map(story => (
          <StoryCard key={story.profile} story={story} profileHref={profileHref} />
        ))}
      </div>
      <p className="photo-credit">Photos: © Adobe Stock · AI-generated images</p>
    </>
  );
}

export default function ImpactStories() {
  return (
    <section id="dmfas-stories">
      <div className="wrap">
        <div className="eyebrow">Impact stories</div>
        <h2>From national needs to practical results</h2>
        <p className="lead">Technology, training and sustained support, shaped around each country’s needs.</p>
        <StoryCards />
        <div className="qcards">
          <Quote
            variant="bar"
            text="We remain convinced that prudent debt management should be a leverage for growth and not a constraint on the future."
            name="H.E. Ms. Rindra Hasimbelo Rabarinirinarison"
            title="Minister of Economy and Finance, Madagascar · 14th Debt Management Conference, March 2025"
          />
          <Quote
            variant="bar"
            text="The transition to DMFAS 7 has significantly enhanced user experience through a more intuitive interface and a simplified reporting module."
            name="Ms. Judith Nabaasa"
            title="Head of the Debt Management Office, Ministry of Finance and Economic Planning, Rwanda"
          />
        </div>
      </div>
    </section>
  );
}
