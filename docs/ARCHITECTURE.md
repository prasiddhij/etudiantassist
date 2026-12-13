# Platform architecture

## Current implementation
The site is a static, browser-rendered application. The homepage now separates semantic HTML, CSS, data and page behaviour:
- `index.html`: document structure and page content.
- `assets/css/styles.css`: shared design system and responsive styles.
- `assets/js/data.js`: resource, project and research catalogues.
- `assets/js/app.js`: homepage rendering and browser interactions.
- `academic.html`, `assets/js/academic.js` and `assets/js/question-bank.js`: searchable academic resource centre and shared 44-item formative question bank.\n- `engineering-lab.html` and `assets/js/engineering-lab.js`: matrix, numerical-method, circuit, mechanics, optics and data-structure teaching tools.\n- `research-centre.html` and `assets/js/research-centre.js`: source-status labels, local metadata review, citation drafting and literature-matrix export.\n- `project-studio.html` and `assets/js/project-studio.js`: ten detailed project briefs with persistent milestones.
- `learn.html` and `assets/js/learning.js`: accessible active-recall practice.
- `workspace.html`, `assets/css/workspace.css` and `assets/js/workspace.js`: academic planning, analytics, engineering calculators, interactive experiments, examination practice, research notes, project studio, knowledge graph and career exploration. The workspace reuses the shared catalogue from `assets/js/data.js` and the common practice bank from `assets/js/question-bank.js`.

## Backend and database evolution
Do not add a production database until accounts, cross-device synchronisation, user-generated content or admin publishing are required. At that point introduce a versioned API boundary and a managed relational database (PostgreSQL is the default recommendation).

Proposed service boundaries:
- `/api/v1/resources`: published study resources and metadata.
- `/api/v1/projects`: project guides and milestones.
- `/api/v1/research`: curated scholarly references.
- `/api/v1/progress`: authenticated learner progress and bookmarks.

Proposed core tables: `users`, `resources`, `projects`, `research_references`, `bookmarks`, `learning_attempts`. Use UUID primary keys, created/updated timestamps, foreign keys, unique DOI constraints where present, and server-side validation. Keep passwords out of application tables by using a managed identity provider. Enforce ownership on every personal-progress endpoint and never trust user IDs supplied by the browser.

Migration sequence:
1. Define OpenAPI contracts and data validation while the static app remains deployable.
2. Move catalogue records from `data.js` into versioned JSON/API responses.
3. Add authentication only when personal accounts are needed.
4. Persist bookmarks and learning attempts after privacy, retention and export requirements are defined.
5. Add database migrations, backups, monitoring, rate limits and deployment secrets before public launch.

## Security and operations
Use HTTPS, restrictive CORS, secure session handling, least-privilege database credentials, environment-based secrets, input validation, output encoding and dependency updates. Never commit API keys or production credentials. The static frontend must remain usable if the API is unavailable.


## Engineering workspace boundary
The workspace is deliberately static-first. Planner entries, practice results, literature notes, selected project milestones and skill reflections are stored in the current browser using localStorage. There is no authentication, cross-device sync, server-side persistence or AI inference. Citation generation formats user-entered metadata only; it does not verify DOI records. The research catalogue remains subject to the item-by-item audit described in `RESEARCH_AUDIT.md`.


## Academic Centre
The Academic Centre is an additive page. It reuses the shared study catalogue, links to the existing subject PDF assets, and imports a separate question bank. Bookmarks reuse the existing `etudiantassist-bookmarks` key; practice history uses `etudiantassist-academic-attempts`. Both remain browser-local. No authentication, backend, AI service or external API is introduced by this feature.


## Shared local data
- `etudiantassist-bookmarks`: existing shared resource bookmarks.
- `etudiantassist-theme`: shared light/dark preference.
- `etudiantassist-workspace-v1`: planner, workspace quiz history, notes, project milestones and skill reflections.
- `etudiantassist-academic-attempts`: Academic Centre practice history, also read by Workspace analytics.
- `etudiantassist-research-reviews-v1`: user-recorded local metadata review declarations.
- `etudiantassist-literature-matrix-v1`: literature review notes.

The Workspace backup format is versioned and imports by merging arrays and progress keys. It is a browser-local portability mechanism, not cloud synchronisation. The application does not transmit these records to a server.

## Dedicated engineering, research and project modules
The Engineering Laboratory contains bounded educational calculations with stated assumptions. It is not design certification. The Research Centre distinguishes pending DOI metadata from discovery entries; a local review declaration is not a platform-level or independent verification. Citation drafting is limited to locally reviewed metadata in that module. The Project Studio enriches existing project IDs and stores progress under the original `project:<id>` workspace keys.
