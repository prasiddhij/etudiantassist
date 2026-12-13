# etudiantassist
**etudiantassist** is a static academic workspace for engineering students. It brings together subject-wise study resources, project roadmaps and research starting points in one searchable interface.
## Live website
**[Visit etudiantassist](https://prasiddhij.github.io/etudiantassist/)**
The live site is published through GitHub Pages. If a deployment has just been updated, allow the Pages build to finish and refresh the site.

## Application preview

**[Open the live application](https://prasiddhij.github.io/etudiantassist/)** to explore the study library, project laboratory and active-recall learning interface.

## Academic Centre

The [Academic Centre](https://prasiddhij.github.io/etudiantassist/academic.html) adds a dedicated academic entry point with filters for the existing 12 subject PDF resources and 24 authored formative questions across four engineering branches. It records practice history and shares the existing bookmark and theme preferences in the current browser. Practice questions are not official previous-year examination questions.

## System architecture

```mermaid
flowchart TD
    V[Visitor] --> H[index.html]
    H --> CSS[assets/css/styles.css]
    H --> APP[assets/js/app.js]
    APP --> DATA[assets/js/data.js]
    A --> AJ[assets/js/academic.js]
    AJ --> QB[assets/js/question-bank.js]
    AJ --> DATA
    APP --> STORE[Browser localStorage]
    V --> L[learn.html]
    L --> LS[assets/js/learning.js]
    LS --> DATA
    LS --> STORE
    V --> A[academic.html]
    A --> AJ[assets/js/academic.js]
    AJ --> QB[assets/js/question-bank.js]
    AJ --> DATA
    V --> W[workspace.html]
    W --> WC[assets/css/workspace.css]
    W --> WJ[assets/js/workspace.js]
    WJ --> DATA
    WJ --> STORE
    DATA --> R[Study resources]
    DATA --> P[Project guides]
    DATA --> Q[Research catalogue]
```

## Implementation and design decisions

- **Static-first delivery:** HTML, CSS and browser JavaScript keep the current site inexpensive to host and easy to inspect without a server.
- **Separation of concerns:** page structure, shared styling, catalogue data and interaction logic live in separate files.
- **Client-side persistence:** bookmarks, theme preference and milestone progress use browser localStorage; they are local to the current browser and are not account-synchronised.
- **Learning interaction:** the learning page provides active-recall practice without requiring a backend.
- **Evolution boundary:** the architecture document describes when an API and PostgreSQL become justified. They are a future design, not part of the current deployment.


## Integrated engineering workspace

The new [Engineering Workspace](https://prasiddhij.github.io/etudiantassist/workspace.html) adds a connected set of static, browser-based tools:

- Academic overview, study planner with due dates and priorities, completion tracking and CSV export.
- Academic analytics for locally recorded formative practice sessions.
- SGPA/CGPA average, credit-weighted average, Ohm's law, number-base and metric-length calculators.
- Interactive logic-gate simulator, binary place-value explorer and bubble-sort trace.
- Topic-filtered examination practice with immediate explanations and local session history.
- IEEE and APA citation drafting, scholarly discovery links and private literature-review notes.
- Project roadmap studio with persistent milestone checklists and Markdown project-brief export.
- Curated engineering concept graph and exploratory technical career skill maps.

The workspace reuses the existing catalogue data and does not replace the original resource library, study PDFs, project guides, bookmarks or learning lab. User-created planner entries, quiz records, literature notes and skill checklists are stored in browser localStorage on the current device only. No backend or AI service is implied. Citation output is a draft and must be checked against publisher metadata before academic submission.

## Engineering contribution

The repository demonstrates the integration of a searchable academic catalogue, browser-persisted user preferences, project milestone tracking, an active-recall interface and accessibility automation. The implementation is documented in the source tree and the architecture and test-plan documents.

## What the project does

### Study materials
- Lists 12 resources across Computer Science (CSE), Electronics (ECE), Mechanical (Mech) and Civil Engineering.
- Filters materials by branch, semester, resource type and search text.
- Links each resource to a longer subject guide in `study-notes.html`.
- Includes PDF study guides for the 12 listed subjects.

### Project laboratory
- Presents six project starting points across AI/ML, Web/App, IoT/Embedded and Core Engineering.
- Labels projects by Beginner, Intermediate or Capstone difficulty.
- Provides technology-stack summaries, milestone checklists and common pitfalls.
- Saves milestone progress in the browser's local storage.

### Research library
- Includes research references and discovery entries across Artificial Intelligence, Computer Science, Electronics, Energy Systems and Engineering Education.
- Filters entries by search text and research domain.
- Provides short summaries and links to papers or scholarly search pages.
- Generates a citation string for copying where the entry includes citation metadata.

### Personal workspace features
- Global search across study resources, projects and research entries.
- Bookmarks saved in browser local storage.
- Light/dark theme control.
- Responsive navigation and layout for smaller screens.

## Technology

This repository is a static front-end project. The current implementation uses:

- **HTML5** for page structure and content.
- **CSS3** for responsive layout, cards, theme variables, dark-mode styling and modal presentation.
- **Vanilla JavaScript ES modules** for catalogue data, homepage interactions and the interactive learning lab.
- **Browser localStorage** for bookmarks, theme preference and project milestone progress.
- **Playwright + axe-core** for automated accessibility scans in CI.

The deployed application remains static: it does not yet include a production API or database. See `docs/ARCHITECTURE.md` for a staged backend and PostgreSQL evolution plan.

## Run locally

### Run with a local HTTP server

1. Clone the repository:

   ```bash
   git clone https://github.com/prasiddhij/etudiantassist.git
   cd etudiantassist
   ```

2. Start a local HTTP server (recommended because the site uses JavaScript modules):

Using Python:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

You can also use the VS Code **Live Server** extension and open the local address it provides.

## Repository structure

```text
etudiantassist/
├── index.html
├── learn.html
├── workspace.html
├── assets/
│   ├── css/ (shared styles, learning-lab and workspace styles)
│   ├── js/ (catalogue data, homepage, learning-lab and workspace logic)
├── docs/
│   ├── ARCHITECTURE.md
│   ├── RESEARCH_AUDIT.md
│   └── ACCESSIBILITY_TEST_PLAN.md
├── tests/
│   └── accessibility.spec.js
├── package.json
├── playwright.config.js
├── .github/workflows/accessibility.yml
├── study-notes.html
└── subject study PDFs
```

The repository also contains the PDF collection ZIP archive and combined PDF resources. The main site links to the individual subject PDFs through the study-notes page.

## Latest website updates

The [Engineering Workspace](https://prasiddhij.github.io/etudiantassist/workspace.html) adds ten areas alongside the existing study library and learning lab:

- Academic overview and study activity summary.
- Planner with subject tasks, due dates, priorities, completion tracking and CSV export.
- Analytics based on locally recorded practice sessions.
- SGPA/CGPA and foundational engineering or computing calculators.
- Interactive laboratory for logic gates, number systems and algorithm tracing.
- Examination centre with topic-filtered practice and explanations.
- Research hub with citation drafting, scholarly discovery and literature notes.
- Project studio with project briefs and milestone tracking.
- Engineering knowledge graph and technical career navigator.

Planner entries, practice history, notes, saved projects, skill progress and theme preference are stored in browser localStorage on the current device and are not account-synchronised. The original resources, subject guides, bookmarks and learning lab remain part of the site. Light and dark themes are supported.

## Attribution

Created by **Prasiddhi B**.
