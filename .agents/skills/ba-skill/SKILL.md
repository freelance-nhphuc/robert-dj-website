---
name: specs-planner
description: Create or update SPECS.md before development. Use this skill to define the MVP, count pages, map user flows, and plan the build order.
---

# BA Skill

Turn the user's idea into a short product spec in the project root.
Use `SPECS.md` as the source of truth for scope, pages, and build order.

## Understand the product

Read the project instructions, README, existing spec, user notes, and routes or screens when available.
For a new project, start with the user's idea.
Ask only questions that could change the scope.
Label assumptions and keep confirmed decisions, proposals, and open questions distinct.

## Write `SPECS.md`

Use `SPECS.template.md` if available.
When updating a spec, preserve approved decisions and flag conflicts or major changes.

1. **Purpose** - State who the product helps, what problem it solves, and the desired outcome in one sentence.
   Include the platform, main use case, and constraints.
2. **Scope** - Group features under MVP, Later, and Out of scope.
   Give each feature a stable ID such as `F-01`.
   State who can do what and how to tell it worked.
3. **Pages** - State the exact MVP page count.
   List each page's ID (`P-01`), name, purpose, main actions, feature IDs, and route or access level where relevant.
   Count only distinct destinations.
   List dialogs, tabs, panels, and empty or error states under their page.
4. **User flows** - Describe navigation and the steps from each main entry point to the user's goal.
5. **Rules and data** - Include only the data, integrations, and business rules the MVP needs.
   Cover sign-in, ownership, permissions, and privacy where relevant.
6. **Build order** - Put phases in dependency order.
   List the feature and page IDs for each phase and one way to verify completion.
7. **Open questions** - Record assumptions and decisions that still need confirmation.

Keep the scope small and avoid adding features the user didn't request.
Leave visual design, mockups, architecture, and code to later steps.

## Check and hand off

- Check that IDs are unique and the page count matches the list.
- Trace every MVP feature to a page or background task and a build phase.
- Make sure every page supports an MVP feature and later features stay out of the MVP.
- Check that user flows, permissions, data, and platform requirements agree.
- Link `SPECS.md` from the project's root `AGENTS.md`, preserving existing instructions.

Report the spec path, MVP page count, core features, assumptions, and open questions.
After scope review, hand off to UI/UX.
If the scope or page count changes, update `SPECS.md` first.
