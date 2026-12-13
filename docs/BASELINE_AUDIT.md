# Repository baseline audit

Audit date: 2026-12-13
Repository: https://github.com/prasiddhij/etudiantassist
Branch inspected: main before the academic-foundation-upgrade branch was created.

## Source-level inventory
- Static site with `index.html`, `learn.html`, `study-notes.html`, and `workspace.html`.
- Shared HTML/CSS/JavaScript implementation with catalogue data in `assets/js/data.js`.
- 12 study-resource records and 12 separately named subject PDF files in the repository tree.
- 6 project roadmap records.
- Research catalogue source contains repeated IDs and repeated titles across its original and appended records; citation actions therefore require a normalised catalogue.
- Learning Lab initially contains 5 hard-coded active-recall questions.
- Workspace documentation describes 10 modules and browser-local persistence.
- Browser storage includes bookmarks, project milestone state, theme preference, and workspace records.
- Playwright and axe-core checks cover the homepage, learning lab, and workspace, plus selected interaction paths.

## Risks found
1. Four items labelled PYQ are described as practice prompts or practice sets; without official exam provenance, they should not be labelled as past papers.
2. Research catalogue entries mix publication claims with search/discovery links, and the audit document already states that metadata review is required.
3. Research data contains duplicate IDs, which can collide in bookmarks and citation lookup.
4. Learning Lab coverage is small relative to the platform's intended subject scope.
5. The current automated suite covers selected flows, not every feature or all mobile/theme combinations.

## Verification status
This is a repository source inspection, not a browser execution report. No claim is made here that the existing Playwright suite passed before changes. The CI workflow is the source of truth for test execution and must be checked after the implementation commit.
