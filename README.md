# EtudiantAssist

**An engineering learning platform for structured study, practical experimentation, research discovery and project development.**

[![Live website](https://img.shields.io/badge/Live%20website-GitHub%20Pages-0969da)](https://prasiddhij.github.io/etudiantassist/)
[![Static application](https://img.shields.io/badge/Architecture-static%20first-2da44e)](docs/ARCHITECTURE.md)
[![Accessibility tests](https://img.shields.io/badge/Tests-Playwright%20%2B%20axe--core-8250df)](.github/workflows/accessibility.yml)

[Open EtudiantAssist](https://prasiddhij.github.io/etudiantassist/) · [Report an issue](https://github.com/prasiddhij/etudiantassist/issues)

---

## Overview

EtudiantAssist is a static-first academic and engineering platform designed to bring together resources that are often scattered across separate tools. It combines a searchable study library, formative practice, engineering calculators and simulations, research workflows, and structured project guidance in one responsive interface.

The platform is intended for students in computer science and allied engineering disciplines. It prioritises practical learning, transparent assumptions, device-local progress and an architecture that can be inspected and extended.

## Platform modules

### 1. Academic Centre

The [Academic Centre](https://prasiddhij.github.io/etudiantassist/academic.html) provides a focused entry point for course resources and practice.

- Search and filter the existing subject PDF resources.
- Explore materials across Computer Science (CSE), Electronics (ECE), Mechanical and Civil Engineering.
- Practise with the authored formative question bank.
- Review explanations and locally recorded practice history.
- Reuse the platform's existing bookmark and theme preferences.

The repository documents 12 subject PDF resources and 44 authored formative questions. These practice questions are not represented as official previous-year examination questions.

### 2. Study library and learning lab

The core site organises study materials, project guides and research catalogue entries.

- Filter study resources by branch, semester, resource type and search text.
- Explore project ideas across AI/ML, Web/App, IoT/Embedded and core engineering.
- Browse research references and scholarly discovery entries by topic.
- Save bookmarks and project milestone progress in the browser.
- Use the learning page for active-recall practice.

### 3. Engineering Workspace

The [Engineering Workspace](https://prasiddhij.github.io/etudiantassist/workspace.html) brings academic planning and practical tools together.

- Study planner with due dates, priorities, completion tracking and CSV export.
- Academic analytics based on locally recorded formative practice sessions.
- SGPA/CGPA and credit-weighted average calculators.
- Foundational engineering and computing calculators.
- Interactive logic-gate, number-system and algorithm-tracing activities.
- Topic-filtered examination practice with explanations.
- Research notes, citation drafting and literature-review support.
- Project roadmaps, milestone checklists and project-brief export.
- Engineering knowledge graph and technical career skill maps.

### 4. Engineering Laboratory

The [Engineering Laboratory](https://prasiddhij.github.io/etudiantassist/engineering-lab.html) provides interactive educational tools covering:

- Matrix determinants and inverses.
- Bisection and Newton–Raphson root approximations.
- Simpson numerical integration.
- Resistor-network calculations.
- Force resolution.
- Fibre-optic acceptance calculations.
- Stack and queue simulations.

Each tool is intended for learning and states its relevant formula or assumptions. Outputs are not engineering design certification.

### 5. Research Centre

The [Research Centre](https://prasiddhij.github.io/etudiantassist/research-centre.html) supports research discovery and literature organisation.

- Separates DOI-backed catalogue records awaiting metadata review from broader discovery entries.
- Supports user-recorded local metadata review.
- Drafts citations from locally reviewed metadata.
- Organises literature notes and exports a literature matrix.

A local review declaration is not independent publisher verification. Citation drafts must be checked against authoritative publication metadata before academic submission.

### 6. Project Studio

The [Project Studio](https://prasiddhij.github.io/etudiantassist/project-studio.html) provides ten structured project briefs. Each brief includes problem context, objectives, prerequisites, architecture, implementation sequence, testing strategy, limitations and possible further research. Milestone progress reuses the platform's existing project records.

---

## Architecture and technology

EtudiantAssist is currently a static, browser-rendered application. It does not require a production backend to serve its current features.

| Layer | Implementation |
|---|---|
| Structure | HTML5 |
| Styling | CSS3, responsive layouts and theme variables |
| Application logic | Vanilla JavaScript ES modules |
| Catalogue and question data | Shared JavaScript data modules |
| Local persistence | Browser localStorage |
| Hosting | GitHub Pages |
| Automated accessibility checks | Playwright and axe-core |
| CI | GitHub Actions |

### Architecture principles

**Static-first delivery.** The current application is inexpensive to host, easy to inspect and does not depend on a server for its core experience.

**Separation of concerns.** Page structure, shared styles, catalogue data and page-specific interaction logic are maintained separately.

**Shared data models.** Academic, learning and workspace pages reuse common catalogue and question-bank data where appropriate.

**Local-first persistence.** Bookmarks, theme preference, planner entries, practice records, notes and milestone progress are stored in the current browser.

**Explicit evolution boundary.** Authentication, a production API and PostgreSQL are documented as future options, not as features of the current deployment.

See [Platform Architecture](docs/ARCHITECTURE.md) for implementation boundaries and the proposed backend evolution plan.

## Data, privacy and limitations

- Browser-local records remain on the current device and browser profile. They are not account-synchronised or backed up to a server.
- The workspace includes a versioned JSON backup and merge-import flow for portability between browsers or devices.
- The application does not currently provide user accounts, server-side progress storage or AI inference.
- Research discovery and locally recorded metadata review do not amount to independent verification of a publication.
- Citation output is a draft and should be checked against authoritative source metadata.
- Engineering calculators are educational aids, not professional design or safety certification.
- Formative questions are learning material, not official examination papers.

Do not enter sensitive personal, academic-account or other private information into local notes or records.

## Repository structure

```text
etudiantassist/
├── index.html
├── academic.html
├── learn.html
├── workspace.html
├── engineering-lab.html
├── research-centre.html
├── project-studio.html
├── study-notes.html
├── assets/
│   ├── css/
│   └── js/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── RESEARCH_AUDIT.md
│   └── ACCESSIBILITY_TEST_PLAN.md
├── tests/
│   └── accessibility.spec.js
├── .github/
│   └── workflows/
│       └── accessibility.yml
├── package.json
├── playwright.config.js
└── subject study PDFs and related resources
```

Key application modules include:

| File | Responsibility |
|---|---|
| `assets/js/data.js` | Shared study, project and research catalogues |
| `assets/js/app.js` | Homepage rendering and interactions |
| `assets/js/learning.js` | Active-recall learning interactions |
| `assets/js/academic.js` | Academic Centre behaviour |
| `assets/js/question-bank.js` | Shared formative question bank |
| `assets/js/workspace.js` | Planning, analytics and supplementary workspace tools |
| `assets/js/engineering-lab.js` | Engineering and numerical-method tools |
| `assets/js/research-centre.js` | Research catalogue review and literature workflows |
| `assets/js/project-studio.js` | Structured project briefs and milestones |

## Run locally

The site uses JavaScript modules, so serve it over HTTP rather than opening the HTML files directly.

```bash
git clone https://github.com/prasiddhij/etudiantassist.git
cd etudiantassist
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

Alternatively, use the VS Code Live Server extension.

## Run accessibility tests

Install the project dependencies:

```bash
npm install
npx playwright install
```

Run the configured Playwright suite:

```bash
npm run test:a11y
```

The suite uses Playwright and axe-core for automated accessibility checks. Automated scans are useful safeguards, but they do not replace manual keyboard, screen-reader and usability testing. See the [Accessibility Test Plan](docs/ACCESSIBILITY_TEST_PLAN.md).

## Deployment

The public site is hosted on GitHub Pages:

**[https://prasiddhij.github.io/etudiantassist/](https://prasiddhij.github.io/etudiantassist/)**

The deployment workflow and repository Pages configuration determine how updates are published. A repository commit alone should not be treated as proof that a deployment has completed; check the relevant GitHub Actions run and then verify the live pages.

## Roadmap

The documented architectural direction is to preserve the static experience while adding infrastructure only when a concrete need arises.

Potential future capabilities include:

- Versioned API contracts for shared academic and project catalogues.
- Optional accounts and cross-device progress synchronisation.
- Managed relational persistence for user-owned records.
- Stronger source review and metadata provenance for research entries.
- Expanded automated and manual accessibility testing.

These are future directions, not claims about functionality already deployed. The staged approach is described in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, accessibility expectations and the pull request checklist. Contributions should keep the platform accessible, maintainable and transparent.

1. Keep changes focused and document new assumptions.
2. Add or update tests for changed behaviour.
3. Preserve responsive layouts and keyboard accessibility.
4. Do not present draft citations or unreviewed research metadata as verified.
5. Do not commit credentials, private student records or other sensitive data.

Use [GitHub Issues](https://github.com/prasiddhij/etudiantassist/issues) to report bugs or suggest improvements.

## Attribution

Created by **Prasiddhi B**.
