import DemoChrome from './components/DemoChrome.jsx';
import { mount } from './mount.jsx';

// Only the combined demo imports the corporate header and footer, so Drupal bundles never load them.
mount('app-root-2026-dmfas', 'home', { preview: true, Chrome: DemoChrome });
