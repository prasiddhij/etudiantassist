# etudiantassist

**etudiantassist** is a static academic workspace for engineering students. It brings together subject-wise study resources, project roadmaps and research starting points in one searchable interface.

## Live website

**[Visit etudiantassist](https://prasiddhij.github.io/etudiantassist/)**

The live site is published through GitHub Pages. If a deployment has just been updated, allow the Pages build to finish and refresh the site.

The site is organised around three activities: **Learn** with study materials, **Build** with project guides, and **Investigate** with research references.

## Application preview and screenshots

**[Open the live application](https://prasiddhij.github.io/etudiantassist/)** to explore the study library, project laboratory and active-recall learning interface.

> **Screenshot status:** The repository does not currently contain verified application screenshot files, so this README does not embed invented or unrelated images. Add genuine browser captures under `docs/screenshots/` and embed them here when available. Suggested captures: homepage, study-resource filters, project detail/milestones and learning practice.

## System architecture

```mermaid
flowchart TD
    V[Visitor] --> H[index.html]
    H --> CSS[assets/css/styles.css]
    H --> APP[assets/js/app.js]
    APP --> DATA[assets/js/data.js]
    APP --> STORE[Browser localStorage]
    V --> L[learn.html]
    L --> LS[assets/js/learning.js]
    LS --> DATA
    LS --> STORE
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
├── assets/
│   ├── css/ (shared styles and learning-lab styles)
│   └── js/ (catalogue data, homepage logic, learning-lab logic)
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
├── 01_Programming_Fundamentals_Structured_Notes.pdf
├── 02_Engineering_Mathematics_I_Formula_Sheet.pdf
├── 03_Data_Structures_Practice_Questions.pdf
├── 04_Digital_Electronics_Revision_Notes.pdf
├── 05_Network_Theory_Formula_Sheet.pdf
├── 06_Electronic_Devices_Practice_Set.pdf
├── 07_Engineering_Mechanics_Worked_Concepts.pdf
├── 08_Thermodynamics_Formula_Sheet.pdf
├── 09_Fluid_Mechanics_Practice_Questions.pdf
├── 10_Building_Materials_Study_Notes.pdf
├── 11_Surveying_Formula_Sheet.pdf
├── 12_Structural_Analysis_Practice_Set.pdf
├── notes.pdf
├── study-library.pdf
├── EngiHub_12_Separate_Engineering_Notes_PDFs (4).zip
├── robots.txt
├── sitemap.xml
└── googlece3c24f6532a9804.html
```

The repository also contains the PDF collection ZIP archive and combined PDF resources shown above. The main site links to the individual subject PDFs through the study-notes page.

## Accessibility testing

Install the development dependencies and run the automated browser checks:

```bash
npm install
npx playwright install chromium
npm run test:a11y
```

GitHub Actions runs the same Playwright + axe-core checks on pushes to `main` or `platform-foundation` and on pull requests targeting `main`. Automated scans do not replace keyboard, screen-reader, zoom and contrast checks; see `docs/ACCESSIBILITY_TEST_PLAN.md`.

## Deployment

The site is made of static files and is published through GitHub Pages. The public website is **[https://prasiddhij.github.io/etudiantassist/](https://prasiddhij.github.io/etudiantassist/)**.

For GitHub Pages:
1. Open the repository's **Settings → Pages**.
2. Select **Deploy from a branch**.
3. Choose the `main` branch and the repository root (`/`) as the publishing source, if that is the configured layout.
4. Save and wait for the Pages deployment to complete.

Repository: [https://github.com/prasiddhij/etudiantassist](https://github.com/prasiddhij/etudiantassist)

## Data and limitations

- The resource, project and research collections are maintained in `assets/js/data.js`.
- Bookmarks, theme preference and project milestone progress are stored in the current browser only. They are not synchronised between devices.
- The research catalogue contains both DOI-linked references and topic-discovery links. The audit checklist is in `docs/RESEARCH_AUDIT.md`; entries are not to be described as fully verified until each title, author list, year and DOI has been matched to publisher/Crossref metadata.
- The site is an educational resource hub, not an official university learning-management system.

## Copyright and reuse

The repository does not declare an open-source license. The absence of a license does not grant permission for unrestricted reuse. Third-party papers, libraries, fonts and other materials remain subject to their respective owners' terms and licenses.

---

Created by **Prasiddhi B**.
