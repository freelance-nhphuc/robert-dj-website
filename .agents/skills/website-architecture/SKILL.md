---
name: website-architecture
description: Research technology choices and design a new or existing web system in ARCHITECTURE.md.
---

# Website Architecture

Read SPECS.md, THEME.md, existing architecture, dependencies, and deployment settings where available.
Identify the main journeys, data sensitivity, expected traffic, budget, regions, and uptime needs.
Label estimates and ask only about gaps that change the design.

## Research

Check current official docs, compatibility, release support, licensing, and provider pricing.
Compare realistic options against the project requirements and existing stack.
For each major choice, give a recommendation, the closest alternative, and the deciding tradeoff.
Link sources beside the decisions and date cost estimates.
Flag anything you could not verify.

## Write ARCHITECTURE.md

Create or update the root file and preserve approved decisions.

- **Frontend** - Choose a framework, UI library, and build and test tools that fit the theme, accessibility needs, and rendering requirements.
- **Backend** - Define service boundaries, APIs, authentication, permissions, and background work.
- **Data** - Choose a database and storage based on access patterns, consistency, retention, and recovery needs.
- **System design** - Draw a small Mermaid diagram and trace a main request from browser to storage and back, including failure handling.
- **Hosting** - Compare managed hosting with a VPS and explain whether Docker containers are useful.
  Show where DNS, TLS, caching, and load balancing fit and when to add replicas.
- **Operations** - Cover deployment, secrets, migrations, monitoring, backups, restore, and rollback.
- **Build order** - Map the first working flow to the components it needs, then list later steps and measurable scaling triggers.

Keep the initial design proportional to the workload.
Mark unnecessary layers as optional or omit them with a short reason.
Separate proposed infrastructure from deployed resources.
This task ends with the design document.
