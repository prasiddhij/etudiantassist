# etudiantassist implementation roadmap

## Product identity
A comprehensive engineering education ecosystem connecting academic resources, learning and assessment, interactive engineering tools, research and innovation, and project development.

## Guiding constraints
- Preserve existing pages, PDFs, projects, research entries, workspace modules, bookmarks, milestone tracking, and dark/light themes.
- Prefer additive changes and backward-compatible data transformations.
- Keep core learning resources and tools usable without an AI service.
- Keep the platform static-first until accounts, cross-device sync, publishing workflows, or server-side processing justify a backend.
- Never label practice material as official previous-year questions unless provenance is documented.
- Distinguish verified publications from discovery links and unverified metadata.

## Phased delivery

### Phase 0 — Baseline and preservation
- Inventory routes, source modules, PDFs, browser storage keys, and workflows.
- Record baseline test results before broad refactoring.
- Add regression coverage for existing navigation, bookmarks, project milestones, themes, PDFs, learning, and workspace flows.
- Back up browser-local records before any storage migration.

### Phase 1 — Academic foundation (first priority)
- Maintain a structured catalogue with branch, semester, subject, topics, prerequisites, learning outcomes, resource type, source, and content status.
- Expand subject coverage incrementally; do not publish empty or placeholder resources as finished notes.
- Verify that every advertised PDF exists and opens.
- Distinguish notes, formula sheets, practice sets, and officially sourced past papers.
- Improve search and filters without removing existing controls.
- Establish an editorial review process for technical accuracy and source attribution.

### Phase 2 — Learning and assessment
- Replace the small demonstration quiz with versioned, subject-wise question banks.
- Support topic and difficulty filters, explanations, formative feedback, and accessible keyboard interaction.
- Keep formative practice distinct from graded assessments and official examination material.
- Add tests for answer correctness, filtering, restart, completion, and progress announcements.

### Phase 3 — Interactive engineering laboratory
- Extend existing calculators and visualisers with validated inputs, equations, units, assumptions, and worked examples.
- Prioritise mathematics, programming/data structures, digital electronics, physics, mechanics, and fluid/thermodynamic fundamentals.
- State model assumptions and limitations next to every simulation.

### Phase 4 — Research and innovation
- Verify publication metadata against DOI resolver, Crossref, publisher, or institutional sources.
- Treat search links as discovery records, not citations.
- Store verification status, checked date, metadata source, and citation eligibility.
- Add literature-review organisation and export only after metadata rules are enforced.

### Phase 5 — Engineering project studio
- Add problem statements, prerequisites, scope, architecture, implementation stages, test plans, expected results, limitations, and further work.
- Keep milestone state compatible with existing browser storage.
- Link to repositories only when the destination is real and checked.

### Phase 6 — Unified workspace
- Connect bookmarks, academic resources, practice, planner, research notes, and project progress through shared identifiers.
- Improve descriptive analytics without overstating what local practice data proves.
- Keep local storage as the default until user accounts and sync are implemented with a documented privacy model.

### Phase 7 — Backend and advanced services (later)
- Introduce a versioned API and PostgreSQL only when cross-device accounts, shared publishing, or server-side workflows are required.
- Use managed authentication, server-side ownership checks, migrations, backups, rate limits, monitoring, and secret management.
- Add AI-assisted tutoring only as an optional, source-grounded aid with uncertainty and citation safeguards.

## Acceptance criteria
- Existing user-facing features remain available after each release.
- All advertised resource links and PDFs resolve.
- No duplicate research IDs or duplicate catalogue records.
- Publication citation actions are enabled only for verified metadata.
- Critical and serious accessibility issues are addressed before release.
- Unit and browser tests cover the core user journeys.
- Both themes and mobile layouts are regression-tested.
- No claim of successful deployment or validation is made without a passing workflow or runtime evidence.

## Delivery order
Academic content and resource integrity → subject-wise question banks → interactive engineering tools → research verification → project depth → workspace integration → optional backend and AI.
