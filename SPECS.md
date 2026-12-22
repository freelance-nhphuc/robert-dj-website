# DJ Robert Martinez Portfolio

## Purpose

Acquire new customers for DJ Robert Martinez through a responsive public React portfolio that establishes his Mexican-American musical identity, showcases his work, and guides potential clients toward a booking inquiry.

## Confirmed requirements

- Build with React, Vite, and Tailwind CSS.
- Run entirely as a frontend with static content and client-side interactions.
- Use the confirmed professional name DJ Robert Martinez.
- Support English and Mexican Spanish with a flag and language-code toggle beside the Call Robert action.
- Prioritize customer acquisition with an immersive hero and a centered Book Now button leading to a booking inquiry form.
- Organize the remaining portfolio into modular sections for browsing his services, gallery, and background.
- Establish a professional DJ identity and logo inspired by a cool Mexican-American aesthetic for a client in his 40s or 50s.
- Use relevant, approved imagery from Robert's profile where available.
- Public Facebook page supplied by the user is [Armadillo Music](https://www.facebook.com/ArmadilloMusicS.ATx).

## Scope

The proposed MVP is a single-page portfolio.

| ID | MVP feature | Acceptance criteria |
| --- | --- | --- |
| F-01 | DJ introduction and logo | Visitors immediately recognize DJ Robert Martinez and can select the centered Book Now button in the immersive hero to reach the inquiry form. |
| F-02 | Portfolio and photo gallery | Visitors can browse approved promotional and performance images. |
| F-03 | About and DJ services | Visitors can learn about Robert and his confirmed services or musical specialties. |
| F-04 | Contact and booking | Visitors can complete an accessible booking inquiry form with client-side validation and transfer their details through an approved contact channel once configured. |
| F-05 | Responsive navigation | Visitors can access each section on desktop and mobile using keyboard-accessible navigation and switch between English and Spanish. |
| F-06 | Interactive record | Drag or use arrow keys to scratch over the playing track. Only the timeline changes playback position. |
| F-07 | Background soundtrack | Attempt autoplay, offer a fixed play and pause button, and cycle through selected US Latin hits with a playback-timed visualizer. |

Later, if requested, consider event dates, and testimonials when confirmed material becomes available.

Out of scope are server applications, databases, accounts, admin dashboards, payment processing, and internal booking management.

## Pages

**MVP page count: 1.**

| ID | Page | Route | Purpose and actions | Features |
| --- | --- | --- | --- | --- |
| P-01 | DJ portfolio | `/` | Explore the DJ introduction and centered booking action, then browse modular about, services and gallery sections and complete a booking inquiry. | F-01 through F-07 |

The page includes the booking inquiry form with blank, validation error, and ready-to-transfer states, plus a mobile navigation menu.
Unavailable publication content is omitted or represented by clearly labeled prototype material.

## User flows

1. A new visitor arrives on the immersive hero and sees DJ Robert Martinez's identity and centered Book Now button.
2. The visitor selects Book Now to reach the form or scrolls through the modular portfolio to explore the gallery and services.
3. The interested visitor fills in the booking inquiry form and corrects any validation errors.
4. When the delivery channel is configured, the visitor reviews the inquiry and explicitly transfers their details to that channel.
5. A mobile visitor can complete the same journey using accessible navigation and form controls.

## Rules and data

- All information is public static content maintained in the project files.
- Public portfolio content requires no sign-in.
- Proposed inquiry fields are name, contact information, event type, event date, event location, and additional details.
- Keep form entries in client-side memory only until the visitor intentionally transfers them through a confirmed contact channel.
- Use the confirmed number +1 210 621 7580 for calls and WhatsApp drafts.
- Give equal prominence to private celebrations and nightlife bookings.
- Display delivery confirmation only when the selected contact channel can actually confirm delivery.
- Use photos suitable for publication with the owner's approval.
- Profile access failed during initial research, so use the supplied references for photos and branding.
- The design prototype may use clearly identified temporary assets or example content.
- Published claims, photographs, and contact details require confirmation before release.

## Build order

| Phase | Page and features | Verification |
| --- | --- | --- |
| Content and brand discovery | P-01, F-01 to F-04 | Identify available source material and distinguish confirmed content from open items. |
| Theme and prototype | P-01, F-01 to F-07 | Review the complete page at mobile and desktop dimensions and obtain prototype approval. |
| Frontend implementation | P-01, F-01 to F-07 | Build the approved portfolio and verify navigation, form validation and handoff, and responsive layout. |
| Release readiness | P-01, F-01 to F-07 | Check production build, accessibility, asset loading, approved content, and the actual booking delivery channel. |

## Open questions

- Confirm the final soundtrack and preferred branding from the supplied artwork.

- Which photographs from his profile may be published on the website?
- What DJ services, musical genres, and locations does he cover?
- Which form fields are mandatory?

The single-page scope and form fields are proposed pending review.
The primary customer acquisition goal and booking-focused hero are confirmed.

See [THEME.md](THEME.md) for the proposed visual direction.
