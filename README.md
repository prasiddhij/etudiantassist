

## Current website release: Engineering Workspace

The live site now includes a dedicated [Engineering Workspace](https://prasiddhij.github.io/etudiantassist/workspace.html), accessible alongside the original study library and learning lab. Its navigation groups the tools into ten areas:

| Area | Included capabilities |
|---|---|
| Academic overview | Study activity summary, quick SGPA average and links to core resources |
| Planner | Subject tasks, due dates, priorities, completion tracking and CSV export |
| Analytics | Descriptive summaries and trends from locally recorded practice sessions |
| Calculators | SGPA/CGPA and foundational engineering or computing calculations |
| Interactive laboratory | Logic-gate exploration, number-system tools and algorithm tracing |
| Examination centre | Topic-filtered practice questions, explanations and local session history |
| Research hub | Citation drafting, scholarly discovery links and literature notes |
| Project studio | Project briefs, saved project work and milestone tracking |
| Knowledge graph | Curated engineering concept relationships |
| Career navigator | Technical role exploration and skill maps |

The workspace is implemented as a static front-end extension and reuses the existing catalogue data. Its planner, practice history, notes, saved projects, skill progress and theme preference are stored in browser localStorage on the current device. They are not account-synchronised. The original study resources, subject guides, bookmarks and learning lab remain part of the site.

The application supports light and dark presentation through its theme controls. No backend, account system or AI service is implied by these browser-side features. Citation drafts should be checked against publisher metadata before academic use.
