# 2026-dmfas

React + Vite app for **Home** and **Country profiles**. Other DMFAS pages are managed in Drupal.

## Develop and build

Run npm install --install-links, then npm start. The local preview starts on port 8080 or the next free port. npm run build creates dist and refreshes the Drupal manifests' file lists; npm run preview serves the build.

The local chart-tools and minisite-tools packages must be available under ../../un-init-project/packages/. Registry packages require GITHUB_PACKAGES_TOKEN with read:packages.

## Publish to production

1. npm run lint and npm run test:all.
2. npm run login (Azure service principal: AZURE_USER, AZURE_PW, AZURE_TENANT).
3. npm run deploy. This runs npm run release (build, then set manifest versions) and npm run sync-prod (azcopy of dist js, css and assets to the AZURE_STORAGE_NAME $web/2026-dmfas container).
4. Refresh or re-import the apps in Drupal so it reads the new manifest versions.

Manifest versions change only on release. Local builds (npm run build, npm start, tests) never change them. A release advances each manifest version when the deployable build changes, including shared JS/CSS, images and fonts. The first recorded release advances the existing version too, avoiding reuse of an already uploaded version. Releasing identical files again leaves versions unchanged. Release fingerprints are kept in scripts/released-fingerprints.json, so commit it with the manifests after each deploy. azcopy only adds or replaces files: remove obsolete files from the storage container yourself.

## Entries and Drupal assembly

- index.html: combined Home / Country profiles demonstration, with the reusable UNCTAD header and footer.
- home.html: homepage body.
- country-profiles.html: Country profiles body, including country profiles.
- header.html: DMFAS branding/hero block; variant=home (default) or variant=compact.
- map.html: standalone shared country map.
- stories.html: standalone home impact story cards.

Only Home and Country profiles have React page implementations or preview routes. Links to other DMFAS pages use Drupal URLs.

Each entry has a matching public/assets/drupal-app manifest. The root manifest exposes header, home, country-profiles, map and stories variants. Each has a distinct mount ID. Embed a given entry once per Drupal page.

Production assembly: Drupal corporate header, DMFAS header external app, Drupal DMFAS menu, Home or Country profiles body external app, native Drupal blocks and footer. The reusable corporate header/footer appear only in the combined local demonstration. The separate DMFAS header can also be used above ordinary Drupal pages.

## Parameters

Drupal parameters are read from the mount's data-external-app-parameters JSON. Standalone HTML entries accept equivalent query parameters.

Body URL settings include url_home and url_country_profiles. Retained editorial links can use url_about, url_debt_offices, url_donors_partners and url_advisory_group. Defaults are /dmfas for home and /topic/debt-and-finance/dmfas/… for the rest: our-clients (country profiles), about, debt-offices, donors-and-partners and advisory-group. Check these aliases in Drupal. Ordinary Drupal section links use the section ID directly; React country-profile links use #dmfas-profile-<key>.

Header: variant=home|compact and url_home.

Map:
- country: initial ISO alpha-2 or numeric country code, for example zm or 894.
- show_search: true (default) or false.
- show_legend: true (default) or false.
- show_legend_counts: true (default) or false.
- show_sources: true (default) or false; the map disclaimer remains.
- url_country_profiles: destination for profile links.
- show_intro: true (default) or false; shows the directory intro (eyebrow, heading, lead, directory note) above the map.
- intro_eyebrow, intro_title, intro_lead, intro_note_label, intro_note: override each intro line; an empty string hides that line.

The Home map has no intro; the Country profiles map uses the default intro.

Example: map.html?country=zm&show_legend_counts=false&show_sources=false

Impact stories (stories.html, drupal-app.stories.json): only the four home impact story cards and their photo credit (no heading, quotes or background); they fill the width of the Drupal region. url_country_profiles sets where the cards link; each adds #dmfas-profile-<key>. Do not place it on the Home page, which already includes them.

## Code and reusable components

src/jsx/pages contains HomePage and CountryProfilesPage. Each country profile (pages/profiles) keeps its editorial text as JSX and builds it from the shared blocks in components/ProfileBlocks.jsx (groups, sections, debt chart, sources, coverage table, timeline, quote, contact prompt). CountryProfilesPage builds one region per entry in src/data/profiles.json; to add a profile, add it there and register its lazy component in PROFILE_CONTENT. Home's impact stories are a data list in pages/home/ImpactStories.jsx, and the dot charts use components/DotGrid.jsx. The map uses Highcharts with @unctad-infovis/map-tools and the shared public/assets/data/worldmap-economies-54030.topo.json topology. Solid, dashed, dotted and dash-dotted border layers are rendered independently; the dash-dotted layer uses dash-dotted-borders. The existing React selector, legend, cards and keyboard navigation remain app-owned. Shared browser helpers (motion preference, plain-click check, scrolling) are in helpers/dom.js; profile keys in helpers/profiles.js; every entry mounts through helpers/mountEntry.jsx, which gives each React root its own ID prefix so several embeds can share a Drupal page; shared values (contact address, hero photo) are in helpers/constants.js. Country data lives in src/data/countries.json; chart values live in country-debt-charts.json and debt-comparison.json. src/meta.json holds the two page titles.

The corporate demo header and footer (components/DemoChrome.jsx) are imported only by the combined demo entry (Index.jsx), so the Drupal bundles never load them. The app uses general-tools for the corporate demo header, quotes, flags, animated figures and visibility; minisite-tools for the corporate demo footer; chart-tools for charts. Home, Country profiles and the standalone map share the map component.

Styles are scoped to .app-root-2026-dmfas and IDs use the dmfas- prefix. CSS follows the 2026-debt_hub layout: src/jsx/theme.css holds only the design tokens (the general-tools --un-* palette and type scale, scoped to the app root), fonts and shared base styles, and each component or page section imports its own Component.css from the same folder (components/Hero.css is shared by the home and compact headers). Rules use native nesting that mirrors the HTML, properties are alphabetical, and colours and type sizes use the --un-* tokens. Each entry imports theme.css first, so the header and map entries load only the styles they render. Images resolve through asset(). The supplied HTML remains a design and data reference, not a live feed.

Build entry scripts have stable names; shared chunks and CSS have hashes. React is in a separate vendor chunk and the shared stylesheet is the theme chunk, so both stay cached between releases. scripts/postbuild.js updates manifest assets from the generated HTML; versions change only on release (see Publish to production).

Images are WebP (with PNG/JPG fallbacks only where a <picture> needs them) and fonts are WOFF2. Fonts and images referenced only from CSS live in src/assets so Vite ships a single hashed copy; everything in public/ is copied to dist as-is.

## Checks

node scripts/check-drupal-entries.mjs checks body/header separation and two-page preview navigation.
node scripts/check-unified-map.mjs checks the shared homepage/country profiles maps.
node scripts/check-map-entry.mjs checks standalone map parameters and map keyboard navigation.
npm run test:charts compares reusable charts against the designer geometry.
npm run test:all runs npm test plus every browser layout, chart and animation check.

Browser checks share scripts/lib/browser.mjs, which starts Vite on 127.0.0.1:8097 and a headless Chrome on a random local debugging port. Chrome defaults to C:/Program Files/Google/Chrome/Application/chrome.exe; set CHROME_PATH to use another install.

## Code quality and security

Run npm run lint (src, vite.config.js and scripts) for non-mutating error-level checks and npm test for parameter security, two-page navigation and map behaviour. Country profiles are lazy-loaded individually. Only supported primitive embed parameters are accepted; configured navigation URLs allow HTTP(S). Map selection has its own context. The map is a single Tab stop: arrow keys move between countries alphabetically, Home/End jump to the first/last, Enter selects, and a live region announces the selection. Existing SVG button roles have a file-specific semantic-element lint exception because HTML buttons cannot replace SVG paths without changing the map geometry. Shared package APIs remain unchanged.

Selected country profiles: a grid of eight flag cards from the original design (keyboard tabs: arrows, Home, End; labels in profiles.json "tab", flags in public/assets/img/flags) switches between profiles, each with a consistent overview, debt data and support reader. Current software and institutions use the October 2026 country snapshot; cooperation dates and summaries retain the detailed profiles. Shared package APIs were not modified.

Map loading: helpers/dmfasMap.js loads Highcharts on demand and caches topology decoding and indexed country colours. Each chart receives an independent clone of the prepared geometry. The Home map starts within 300px of the viewport; directory and standalone maps load immediately. Failed map loads offer Retry map; failed country profiles have their own retry boundary so other country tabs and the map stay available. scripts/check-map-loading.mjs verifies deferral, retries and cache reuse.

Browser screenshots go to the ignored test-artifacts/ folder; override with TEST_ARTIFACTS_DIR. The optional header typography check requires DMFAS_MOCKUP_PATH pointing to your local reference HTML.
