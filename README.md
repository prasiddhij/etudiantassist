# etudiantassist

**etudiantassist** is a static academic workspace for engineering students. It brings together subject-wise study resources, project roadmaps and research starting points in one searchable interface.

The site is organised around three activities: **Learn** with study materials, **Build** with project guides, and **Investigate** with research references.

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
- **Vanilla JavaScript (ES6+)** for filtering, rendering cards, search, bookmarks, project progress, citation copying, theme switching and navigation.
- **Browser localStorage** for bookmarks, theme preference and project milestone progress.

There is no Node.js build system, backend server, database, or framework required by the current website. The interface and its data are embedded in the HTML files.

## Run locally

### Option 1: Open directly

1. Clone the repository:

   ```bash
   git clone https://github.com/prasiddhij/etudiantassist.git
   cd etudiantassist
   ```

2. Open `index.html` in a modern web browser.

### Option 2: Use a local HTTP server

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
├── copyright.html
├── terms.html
├── robots.txt
├── sitemap.xml
└── googlece3c24f6532a9804.html
```

The repository also contains the PDF collection ZIP archive and combined PDF resources shown above. The main site links to the individual subject PDFs through the study-notes page.

## Deployment

The site is made of static files and can be hosted on GitHub Pages or another static hosting service.

For GitHub Pages:
1. Open the repository's **Settings → Pages**.
2. Select **Deploy from a branch**.
3. Choose the `main` branch and the repository root (`/`) as the publishing source, if that is the configured layout.
4. Save and wait for the Pages deployment to complete.

Repository: [https://github.com/prasiddhij/etudiantassist](https://github.com/prasiddhij/etudiantassist)

## Data and limitations

- The resource, project and research collections are defined directly in the front-end JavaScript within `index.html`.
- Bookmarks, theme preference and project milestone progress are stored in the current browser only. They are not synchronised between devices.
- Research descriptions are brief reading aids. Some entries are scholarly search starting points rather than a direct link to a single paper; verify bibliographic details before citing them in academic work.
- The site is an educational resource hub, not an official university learning-management system.

## Copyright

Project notices are available in [copyright.html](copyright.html) and [terms.html](terms.html). The repository does not declare an open-source license. Unless a separate license is added, reuse should not be assumed to be unrestricted.

---

Created by **Prasiddhi B**.
