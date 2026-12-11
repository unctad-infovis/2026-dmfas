import UNCTADSiteHeader from '@unctad-infovis/general-tools/components/UNCTADSiteHeader.jsx';
import UNCTADSiteFooter from '@unctad-infovis/minisite-tools/components/UNCTADSiteFooter.jsx';
import { DMFAS_EMAIL } from '../helpers/constants.js';

const FOOTER_LINKS = [
  { label: 'Contact DMFAS', url: `mailto:${DMFAS_EMAIL}` },
  { label: 'Map disclaimer', url: 'https://unctad.org/map-disclaimer' }
];

/** Corporate header and footer for the local combined demo only; Drupal provides its own. */
export default function DemoChrome({ children }) {
  return (
    <UNCTADSiteHeader>
      {children}
      <UNCTADSiteFooter links={FOOTER_LINKS} />
    </UNCTADSiteHeader>
  );
}
