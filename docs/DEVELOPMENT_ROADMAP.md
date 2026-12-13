# etudiantassist Comprehensive Development Roadmap

## Product identity
A comprehensive engineering education platform connecting five divisions: Academic Centre, Learning Centre, Engineering Laboratory, Research Centre and Project Studio. The existing ten-module Engineering Workspace remains the personal planning and progress layer.

## Preservation and delivery rules
- Retain the original homepage, study catalogue, 12 PDFs, project modal, research catalogue, learning lab and all ten workspace modules.
- Retain shared styles, responsive behaviour, dark/light preference, bookmarks and project milestone storage keys.
- Keep the site static-first and usable without accounts, a backend, AI or external APIs.
- Add features in separate modules and use existing localStorage keys where continuity is required.
- Treat user-entered research metadata and locally recorded review declarations as unverified by the platform.
- Keep synthetic, simulated and illustrative results distinct from empirical evidence.

## Delivery status

### Phase 1 — Academic foundation
**Implemented.**
- Dedicated Academic Centre linked to the original portal.
- Search by keyword, branch, semester and resource type across the 12 existing PDF resources.
- Direct links to the existing PDF files retained.
- 44 authored formative questions with branch, subject, topic, difficulty, answer and explanation fields.
- Local practice history and shared bookmark/theme preferences.
- Content provenance and syllabus-alignment caveats displayed.

**Remaining content work:** add further subject PDFs only after the material is authored or sourced, checked for accuracy and mapped to a declared syllabus. The current 12 PDFs have not been represented as universally syllabus-aligned.

### Phase 2 — Learning and assessment
**Implemented baseline.**
- Academic Centre and Workspace examination centre use the shared 44-question bank.
- Subject, topic and difficulty filters, immediate feedback and explanations.
- Session history is stored locally.
- Workspace analytics combines sessions from both practice centres.
- Formative items are not labelled as official past examination questions.

**Further expansion:** add more numerical-response formats, worked multi-step solutions and item-level source references as validated question content becomes available.

### Phase 3 — Engineering Laboratory
**Implemented baseline.**
- Matrix determinant and inverse tools for 2×2 and 3×3 matrices.
- Bisection and Newton–Raphson root approximation for documented sample functions.
- Composite Simpson's 1/3 numerical integration.
- Series/parallel resistor networks and ideal source current.
- Planar force resolution and moment calculation.
- Step-index fibre numerical aperture and acceptance angle.
- Stack and queue operation simulator.
- Existing logic-gate, binary and sorting tools remain in the Workspace.
- Formulae, units, assumptions and numerical limitations are displayed.

**Further expansion:** add more matrix operations, differential-equation solvers, circuit network analysis, free-body diagram authoring and validated visualisations with independent test cases.

### Phase 4 — Research and innovation
**Implemented workflow; external record audit remains outstanding.**
- Research Centre separates DOI-backed records awaiting review from discovery entries.
- A local metadata review form records the publisher/institutional URL, complete authors, title, year, venue, DOI and review date.
- Citation drafts are available only for locally reviewed records in the Research Centre.
- Literature notes capture question, method, finding and limitations.
- CSV and Markdown exports are available.
- The catalogue currently has 17 unique records: DOI-backed records begin in pending status; discovery entries remain labelled as discovery.
- No record is described as independently verified by etudiantassist.

**Outstanding verification:** check each DOI resolver, Crossref record and publisher landing page item by item. A local review declaration is not an independent audit. Any mismatched record must be corrected or reclassified as discovery.

### Phase 5 — Project Studio
**Implemented baseline.**
- Expanded the catalogue from six to ten project tracks.
- Ten structured briefs cover problem statements, objectives, prerequisites, suggested architecture, implementation sequence, testing, limitations and further research.
- Project search, domain and difficulty filters.
- Milestone checklists reuse the existing `project:<id>` progress keys.
- Detailed Markdown project brief export.
- The original homepage project catalogue and modal remain available.

**Further expansion:** attach repository-specific implementation templates and validated sample datasets where available. Do not invent live project repositories or empirical results.

### Phase 6 — Unified Workspace
**Implemented baseline.**
- Original ten workspace modules retained.
- Practice analytics combines Academic Centre and Workspace examination sessions.
- Existing bookmark and theme preferences remain shared.
- JSON backup export includes planner data, progress, bookmarks, theme, practice history, local research reviews and literature notes.
- Import validates the backup format and merges records without intentionally replacing existing entries.
- No backend or cross-device synchronisation has been added.

**Future infrastructure gate:** introduce authentication, an API and PostgreSQL only when cross-device sync, shared publishing or managed user accounts become necessary. Define privacy, retention, account recovery, migrations and backup operations before that transition.

## Validation and acceptance
- Existing PDF files and original pages remain in the repository.
- Existing bookmark and milestone keys are reused.
- New pages are included in automated axe-core scans.
- Playwright tests cover academic filters, question bank integrity, numerical tools, research review, project progress, backup merging and 320px layout.
- GitHub Actions is the source of truth for automated test results.
- Manual screen-reader, keyboard, zoom, device and colour-theme checks remain necessary.
- External research metadata verification remains a separate, item-level task.
- Educational calculators are not professional engineering design tools.
