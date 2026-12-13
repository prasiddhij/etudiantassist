# Complete Engineering Workspace

## What was added
A separate static-first workspace at `workspace.html`, linked from the existing homepage. It preserves the original catalogue, PDF study notes, project modal and milestone tracking, research catalogue, bookmarks, theme control and active-recall learning lab.

### Workspace modules
- **Academic overview:** local task and practice summaries, quick SGPA calculator and shortcuts.
- **Academic planner:** subject tasks, target dates, priorities, completion state and CSV export.
- **Academic analytics:** descriptive practice-session history and mean score.
- **Calculators:** equal/credit-weighted SGPA average, Ohm's law, quadratic equation roots, base conversion and metric length conversion.
- **Interactive laboratory:** logic gate simulator, binary place-value conversion and bubble-sort trace.
- **Examination centre:** topic-filtered practice quizzes with immediate explanations and local session history.
- **Research hub:** IEEE/APA citation drafting, scholarly search links and local literature review notes.
- **Project studio:** existing project catalogue, project idea finder, persistent milestone tracking, Mermaid architecture starter and Markdown project brief export.
- **Knowledge graph:** curated subject connections and example learning pathways.
- **Career navigator:** technical role pathways and private skill-reflection checklists.

## Architecture and privacy
The workspace uses the existing Vanilla JavaScript and static hosting architecture. It does not require a backend, API key, external AI service or account system. Tasks, quiz history, literature notes, theme preference and skill checklists are stored in browser localStorage on the current device. They are not synchronised across devices. Avoid entering personal, confidential or sensitive information.

Citation output is a draft assembled from user-entered metadata. It does not verify a DOI or publication metadata. Verify records against the publisher or Crossref before formal academic use. Quiz questions are formative practice items, not official past examination questions. Career pathways are exploratory rather than aptitude or hiring assessments.

## Validation
Run:
```bash
npm install
npx playwright install --with-deps chromium
npm run test:a11y
```
The workspace should be tested on desktop and mobile, with keyboard-only navigation and both colour themes.


## Roadmap extensions
The separate [Academic Centre](../academic.html) provides a filtered view of the 12 existing PDFs and shares a 44-question formative bank with the Workspace examination centre. The separate [Engineering Laboratory](../engineering-lab.html) adds matrix operations, root approximation, Simpson integration, ideal resistor networks, planar force and moment calculations, optical-fibre acceptance calculations and stack/queue simulation.

The [Research Centre](../research-centre.html) distinguishes pending DOI-backed records from discovery entries, stores local metadata review declarations and exports literature matrices. The [Project Studio](../project-studio.html) provides ten detailed project guides and reuses the original project milestone storage. The workspace overview provides a versioned JSON export and non-destructive merge import for local data.

Practice analytics combines Academic Centre and Workspace sessions. All personal records remain in browser localStorage and are not account-synchronised. The research catalogue is not independently verified; local review status is explicitly user-recorded.
