# New Website

Check existing work and resume at the first incomplete stage.
Preserve approved decisions and revisit affected steps when requirements change.
Continue automatically unless a decision or approval is needed.

1. **Scope** - Have `ba_agent` use `specs-planner` to write SPECS.md.
2. **Theme** - Run only the theme step of [New UI/UX](new-ui-ux.md) with `new-ui-ux`.
3. **Architecture** - Have `architect` use `website-architecture` to research the stack and write ARCHITECTURE.md from SPECS.md and THEME.md.
   This workflow targets React, so compare React frameworks and flag any conflict before building.
4. **Prototype** - Resume `new-ui-ux` for the HTML prototype, UX review, and browser feedback.
   Wait for explicit approval of the current prototype before the showroom or implementation.
5. **Showroom** - Have the designer finish ui-design/ui-showroom.html.
6. **React** - Have `new-react` follow [New React app](new-react.md) using the approved design and architecture.
7. **QA** - Have `qa` use `website-qa` to verify the MVP flows against SPECS.md and the approved prototype.
   Send failures to the responsible agent for fixes and retest.
   Report remaining issues, unverified integrations, and any decisions still needed.

Designing the backend and hosting does not deploy them.
Identify any simulated data or services in the handoff.
