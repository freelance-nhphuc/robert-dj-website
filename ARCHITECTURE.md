# Portfolio architecture

Research date: December 19, 2026.
This proposed architecture follows [SPECS.md](SPECS.md) and [THEME.md](THEME.md).
No infrastructure has been provisioned.

## Constraints and workload

The MVP consists of one public portfolio page and a client-side booking inquiry form, centered on acquiring new customers through the Book Now action.
Traffic volume, hosting budget, target region, domain ownership, and availability requirements are unknown.
An initial design assumption is a modest local-business audience with occasional bursts of visitors after events or social posts.
A globally distributed static site accommodates those bursts and serves mobile visitors with minimal infrastructure.

## Frontend

| Decision | Recommendation | Closest alternative and tradeoff |
| --- | --- | --- |
| Framework and build | React with the Vite React TypeScript template, as requested. | React Router framework mode provides routing and static pre-rendering. Next.js static export also supports pre-rendering. Both are useful for multi-page content sites, while this portfolio has one route and ordinary section links. [React framework guide](https://react.dev/learn/creating-a-react-app), [Vite guide](https://vite.dev/guide/) |
| Runtime for tooling | Node.js 22 LTS with a current patch release and npm lockfile. The installed Node version is 22.20.0 and npm is 10.9.3, satisfying Vite's documented 22.12+ requirement at research time. | Node.js 24 LTS provides a longer support window. Adopt it if build dependencies or hosting require it. [Node release schedule](https://nodejs.org/en/about/previous-releases) |
| Styles | Tailwind CSS v4 through `@tailwindcss/vite`, with approved palette and typography expressed as theme tokens. | Plain CSS works for this scope, while Tailwind is a user requirement and provides responsive design utilities. [Tailwind Vite installation](https://tailwindcss.com/docs/installation/using-vite) |
| UI and motion | Purpose-built React sections, native HTML controls, CSS transitions, and Motion for React for immersive hero and scroll-linked effects. Use reduced-motion handling. | CSS and Intersection Observer are lighter alternatives for simple effects. Add Lenis optionally if the approved prototype benefits from eased scrolling and works with native navigation. [Motion scroll animation](https://motion.dev/docs/react-scroll-animations), [Lenis integration](https://motion.dev/docs/lenis) |
| Booking form | Native input validation and component-local state for the small inquiry form. | React Hook Form is optional if validation rules or field interactions grow more complex. [React Hook Form guide](https://react-hook-form.com/get-started) |
| QA | TypeScript checking, ESLint, production build, browser interaction checks through Playwright, and manual visual review. | Manual-only browser testing covers visual details, while automation helps catch navigation and responsiveness regressions. [Playwright documentation](https://playwright.dev/docs/intro) |

React, Vite, and Tailwind are available under permissive MIT licenses.
Check dependency licenses when installing optional packages and retain applicable attribution.
[React license](https://github.com/react/react/blob/main/LICENSE), [Vite license](https://github.com/vitejs/vite/blob/main/LICENSE), [Tailwind license](https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE).

Tailwind v4 requires modern browser features, with documented support for Chrome 111, Safari 16.4, and Firefox 128 or newer.
Confirm browser compatibility against the target audience if legacy support becomes a requirement.
[Tailwind compatibility](https://tailwindcss.com/docs/compatibility).

### Component and content boundaries

- `App` composes page sections in the approved order.
- Sections own their presentation and accept the content they display.
- A static typed content module contains Robert's approved biography, services, contact links, and gallery metadata.
- A local asset directory contains approved web-ready images, the logo, and any licensed self-hosted fonts.
- Keep mobile menu state within the navigation component and add local component state only for interactions shown in the approved prototype.
- Compose the immersive hero and its centered Book Now link with modular sections for the biography, services, and gallery.
- Keep inquiry values and validation in the booking form, with delivery handled through the selected external contact mechanism.
- Use semantic landmarks, section IDs, headings, accessible names, visible focus, and native links for navigation and contact.
- Animate approved hero and scroll reveals with Motion and respect the operating system's reduced-motion preference using MotionConfig, useReducedMotion and CSS media queries.
- If Lenis is adopted, integrate it into Motion's frame loop, preserve touch and keyboard scrolling and anchor navigation, and disable eased motion for reduced-motion users. [Motion accessibility](https://motion.dev/docs/react-accessibility), [Lenis integration](https://motion.dev/docs/lenis).

Keep the essential page title, description, and social sharing metadata in `index.html` so they are available before React loads.
Use meaningful alternative text, responsive image sizes, explicit dimensions to prevent shifts, and lazy loading for below-the-fold photographs.
Choose the hero image for fast first paint and keep its loading priority high.

## Backend and data

The static frontend requires no server application, API, background jobs, authentication, or database.
The content module and local approved assets act as the portfolio's source data, versioned with its code.
The form collects the proposed name, contact information, event type, event date, event location, and additional details in ephemeral component-local state.
Validate fields with native form constraints and display accessible field errors.
After validation, the visitor explicitly transfers the details through an approved external channel.
Offer direct calls and prefilled WhatsApp drafts at the confirmed +1 210 621 7580.
The visitor sends the draft in WhatsApp.
Keep the form available for retry.
The React playlist uses one [Spotify Embed controller](https://developer.spotify.com/documentation/embeds/references/iframe-api) and track IDs from src/tracks.ts.
Attempt playback on entry with a manual play fallback.
The local preview reads volume measurements from tracks.js to draw the waveform with Canvas 2D.
The React visualizer uses playback timing from Spotify and local scratch gestures.
Playback requires internet access and may be limited to previews.
Use Web Audio for short velocity-sensitive scratches independent of the playing track.
Pointer and keyboard gestures turn the vinyl while the timeline controls seeking.
Disable automatic movement with reduced motion and handle playback errors.
Keep inquiry data out of browser persistence, analytics, and website URLs.

During implementation, use only approved photographs and claims in production output.
The design may use distinctly identified concept imagery until Robert's assets are supplied.
Book Now remains a working section link to the inquiry form even if its delivery channel is unavailable.

## System flow

```mermaid
flowchart LR
    Source[Git repository and approved assets] --> Build[Vite build]
    Build --> Files[Versioned dist files]
    Files --> CDN[Static hosting and CDN]
    Browser[Visitor browser] -->|HTTPS GET| CDN
    CDN -->|HTML, CSS, JS, images| Browser
    Browser -->|Explicit validated inquiry handoff| Contact[Approved contact service]
```

The browser resolves the domain through DNS, loads `index.html` over HTTPS, then requests styles, scripts, and images from the static hosting provider.
React renders the approved content locally.
Navigation uses document section anchors, including the Book Now link.
The visitor enters event details into the inquiry form, validates them locally, and explicitly initiates the selected external delivery mechanism.
If a picture request fails, its alternative text and reserved layout remain available.
If an external contact channel is unavailable, keep inquiry values intact and display the actual availability state.
The visitor can retry or use another verified contact channel when one has been provided.
If an essential asset fails on deployment, restore the previous working static build.

## Hosting and operations

Recommend managed static hosting with Cloudflare Pages as one suitable provider.
Cloudflare Pages offers distributed delivery and unlimited free static asset requests under its current pricing, with free-plan build quotas.
Git integration supports preview deployments and build status checks.
Use the provider URL for preview and attach the owner's approved domain for release with managed TLS.
Estimated static delivery cost is $0 per month as of December 19, 2026, excluding domain registration and any optional paid service.
[Cloudflare pricing](https://developers.cloudflare.com/pages/functions/pricing/), [limits](https://developers.cloudflare.com/pages/platform/limits/), [Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/), [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

The closest self-hosted alternative is a small VPS serving the same static `dist` folder through Nginx or Caddy.
DigitalOcean advertises a basic 512 MiB VPS at $4 per month as of the research date, and higher-memory configurations start at $6 per month.
A VPS requires server maintenance, certificate management, availability monitoring, operating system security updates, and potentially paid storage or backups.
Managed static hosting handles the public delivery layer and needs no Docker container or application replicas for this project.
[DigitalOcean VPS pricing](https://www.digitalocean.com/pricing/droplets).

Deployment process after design approval and implementation:

1. Lock package versions and record the Node version used for the build.
2. Install reproducibly using `npm ci` and run the type, lint, and build checks.
3. Run `npm run build` and test the generated `dist` output using Vite preview.
4. Publish the `dist` directory to a preview URL and verify the public page, assets, and booking inquiry flow.
5. Upon release approval, deploy the verified build to the production domain.
6. Monitor HTTPS availability, broken assets, and booking inquiry handoff after content changes.

Use long cache lifetimes for fingerprinted assets and revalidation for `index.html` so new builds load consistently.
Git keeps the content and site source recoverable, and the owner should retain a separate copy of original approved photos.
No application secrets or schema migrations are required.
Configure deployment credentials only within the hosting account or CI secret manager if applicable.
Rollback by restoring a known working deployment or rebuilding a previous commit.
[Cloudflare Pages rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/), [Vite static deployment](https://vite.dev/guide/static-deploy.html).

## Build order and verification

1. Approve the design and provisionally define the content schema for F-01 through F-04.
2. Build the React page structure, apply Tailwind theme tokens, and implement the immersive hero, centered Book Now action, modular sections, navigation, and validated inquiry form (F-01, F-04, F-05).
3. Add approved static data and optimized portfolio images (F-02, F-03).
4. Check desktop and mobile layouts, reduced motion, keyboard navigation, link targets, form validation and real delivery states, responsive image loading, and the production build (F-01 through F-07).
5. Verify the hosted preview after the owner confirms content and the desired domain.

Set an initial performance target of Largest Contentful Paint at or below 2.5 seconds in a representative mobile performance check.
If the target is consistently missed, optimize the hero, fonts, and asset sizes before considering more infrastructure.
Review hosting limits if deployment frequency approaches 500 builds per month or if the portfolio expands to large audio or video assets.
Revisit framework pre-rendering if the site later requires distinct indexable pages or extensive search discovery.

## Decisions pending

- Confirm approved brand and photography, region, services, publication language, form requirements and final soundtrack.
- Confirm domain ownership and desired hosting provider before deployment.
- Verify exact package versions, peer dependencies, font licenses, and installed build compatibility during implementation.

Provider account-specific availability and pricing have not been verified through an authenticated account.
