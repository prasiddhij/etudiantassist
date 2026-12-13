# etudiantassist Comprehensive Development Roadmap

## Product identity
A comprehensive engineering education ecosystem connecting academic resources, learning and assessment, interactive engineering tools, research and innovation, and project development.

## Preservation principles
- Preserve the current homepage, project catalogue, research catalogue, PDFs, learning lab and all ten existing workspace modules.
- Preserve the shared CSS design language, light/dark theme preference and responsive layouts.
- Preserve existing bookmark and project milestone storage keys.
- Make additions incrementally and retain a rollback path.
- Back up and migrate browser data before changing storage schemas.
- Keep core academic functions independent of AI or third-party service availability.

## Delivery sequence

### Phase 1 — Academic foundation
- Add a dedicated Academic Centre while retaining the existing homepage and study library.
- Improve resource search and filters.
- Keep direct links to the existing subject PDF assets.
- Introduce explicit content provenance and syllabus-alignment caveats.
- Add topic-based formative practice with explanations and local session history.
- Expand subject coverage only when reliable material is available.

### Phase 2 — Learning and assessment
- Expand question banks by subject, topic and difficulty.
- Add numerical exercises, worked explanations and revision workflows.
- Keep formative practice distinct from official examination papers.
- Add regression tests for answer evaluation, progress and session history.

### Phase 3 — Engineering laboratory
- Extend the existing calculators, logic-gate simulator, binary explorer and sorting trace.
- Add matrix, numerical-method, circuit and data-structure visualisations.
- Document equations, assumptions, units, input ranges and limitations for every tool.

### Phase 4 — Research and innovation
- Audit each publication record against DOI resolver, Crossref and publisher metadata.
- Label discovery searches separately from verified publications.
- Generate formal citations only from complete verified metadata.
- Add literature review export and source tracking after data validation.

### Phase 5 — Project studio
- Expand each guide with problem statement, prerequisites, architecture, implementation, testing, limitations and further work.
- Preserve existing milestone state.
- Add repository links and documentation exports where available.

### Phase 6 — Unified workspace
- Integrate bookmarks and progress views across divisions.
- Improve local data export/import and storage resilience.
- Introduce authentication and PostgreSQL only when cross-device synchronisation or shared publishing is a demonstrated requirement.

## Acceptance criteria
- Existing PDFs and navigation remain functional.
- Existing bookmarks and milestones are not lost.
- Both themes work on all supported pages.
- Responsive layout is tested at 320 CSS pixels and above.
- Critical and serious accessibility violations are resolved.
- Core user journeys have automated regression coverage.
- Research records are never labelled verified without an item-level check.
- Simulated, illustrative and empirical results are clearly distinguished.
