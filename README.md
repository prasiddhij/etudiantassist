# etudiantassist
**etudiantassist** is a comprehensive, static-first engineering education platform. It connects academic resources, active learning, interactive engineering tools, research workflows and structured project development.
## Live website
**[Visit etudiantassist](https://prasiddhij.github.io/etudiantassist/)**
The live site is published through GitHub Pages. If a deployment has just been updated, allow the Pages build to finish and refresh the site.

## Application preview

**[Open the live application](https://prasiddhij.github.io/etudiantassist/)** to explore the study library, project laboratory and active-recall learning interface.

## Academic Centre

The [Academic Centre](https://prasiddhij.github.io/etudiantassist/academic.html) adds a dedicated academic entry point with filters for the existing 12 subject PDF resources and 44 authored formative questions across four engineering branches. It records practice history and shares the existing bookmark and theme preferences in the current browser. Practice questions are not official previous-year examination questions.

## System architecture

```mermaid
flowchart TD
    V[Visitor] --> H[index.html]
    V --> A[academic.html]
    V --> L[learn.html]
    V --> W[workspace.html]\n    V --> E[engineering-lab.html]\n    V --> R[research-centre.html]\n    V --> P[project-studio.html]
    H --> APP[assets/js/app.js]
    APP --> DATA[assets/js/data.js]
    A --> AJ[assets/js/academic.js]
    AJ --> QB[assets/js/question-bank.js]
    AJ --> DATA\n    E --> EJ[assets/js/engineering-lab.js]\n    R --> RJ[assets/js/research-centre.js]\n    RJ --> DATA\n    P --> PJ[assets/js/project-studio.js]\n    PJ --> DATA
    L --> LS[assets/js/learning.js]
    LS --> DATA
    W --> WC[assets/css/workspace.css]
    W --> WJ[assets/js/workspace.js]
    WJ --> DATA
    APP --> STORE[Browser localStorage]
    AJ --> STORE
    LS --> STORE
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
- Topic-filtered examination practice using the shared 44-question bank, with immediate explanations and local session history.
- IEEE and APA citation drafting, scholarly discovery links and private literature-review notes.
- Project roadmap studio with persistent milestone checklists and Markdown project-brief export.
- Curated engineering concept graph and exploratory technical career skill maps.

The [Engineering Laboratory](https://prasiddhij.github.io/etudiantassist/engineering-lab.html) adds matrix determinants and inverses, bisection and Newton–Raphson root approximations, Simpson integration, resistor networks, force resolution, fibre-optic acceptance calculations and stack/queue simulations. Each tool states its formula and assumptions.\n\nThe [Research Centre](https://prasiddhij.github.io/etudiantassist/research-centre.html) separates DOI-backed records awaiting metadata review from discovery entries, supports a local review record, creates citation drafts only from locally reviewed metadata and exports a literature matrix. Local review is a user-recorded check, not independent certification.\n\nThe [Project Studio](https://prasiddhij.github.io/etudiantassist/project-studio.html) contains ten project briefs with problem statements, objectives, prerequisites, architecture, implementation sequences, testing strategies, limitations and further research. It reuses the existing project milestone storage.\n\nThe workspace reuses the existing catalogue data and does not replace the original resource library, study PDFs, project guides, bookmarks or learning lab. User-created planner entries, quiz records, literature notes and skill checklists are stored in browser localStorage on the current device only. No backend or AI service is implied. Citation output is a draft and must be checked against publisher metadata before academic submission.

## Engineering contribution

The repository demonstrates the integration of a searchable academic catalogue, browser-persisted user preferences, project milestone tracking, an active-recall interface and accessibility automation. The implementation is documented in the source tree and the architecture and test-plan documents.

## What the project does

### Study materials
- Lists 12 resources across Computer Science (CSE), Electronics (ECE), Mechanical (Mech) and Civil Engineering.
- Filters materials by branch, semester, resource type and search text.
- Links each resource to a longer subject guide in `study-notes.html`.
- Includes PDF study guides for the 12 listed subjects.

### Project laboratory
- Presents ten project starting points across AI/ML, Web/App, IoT/Embedded and Core Engineering.
- Labels projects by Beginner, Intermediate or Capstone difficulty.
- Provides technology-stack summaries, milestone checklists and common pitfalls.
- Saves milestone progress in the browser's local storage.

### Research library
- Includes research references and discovery entries across Artificial Intelligence, Computer Science, Electronics, Energy Systems and Engineering Education.
- Filters entries by search text and research domain.
- Provides short summaries and links to papers or scholarly search pages.
- Labels DOI-backed publication records as pending until checked; discovery entries remain separate. The Research Centre can save a local metadata-review declaration and draft citations from that reviewed record.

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
├── workspace.html\n├── academic.html\n├── engineering-lab.html\n├── research-centre.html\n├── project-studio.html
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

The [Engineering Workspace](https://prasiddhij.github.io/etudiantassist/workspace.html) retains its ten original modules and now shares a 44-question practice bank with the Academic Centre. New dedicated divisions extend the platform:

- Academic overview and study activity summary.
- Planner with subject tasks, due dates, priorities, completion tracking and CSV export.
- Analytics based on locally recorded practice sessions.
- SGPA/CGPA and foundational engineering or computing calculators.
- Interactive laboratory for logic gates, number systems and algorithm tracing.
- Examination centre with topic-filtered practice and explanations.
- Research hub with citation drafting, scholarly discovery and literature notes.
- Project studio with project briefs and milestone tracking.
- Engineering knowledge graph and technical career navigator.

Planner entries, practice history, notes, saved projects, skill progress, bookmarks, local research reviews and theme preference are stored in browser localStorage on the current device and are not account-synchronised. The workspace now provides a versioned JSON backup and merge-import flow; imports merge records rather than deleting existing local entries. The original resources, subject guides, bookmarks and learning lab remain part of the site. Light and dark themes are supported. DOI-backed catalogue entries remain pending until reviewed against authoritative records; no automated publisher verification is claimed.

## Attribution

Created by **Prasiddhi B**.
