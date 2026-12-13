# Academic Centre

## Purpose
The Academic Centre is an additive academic entry point for the etudiantassist platform. It provides searchable access to the existing subject PDF collection and a structured formative practice bank.

## Current scope
- 12 existing subject resources across CSE, ECE, Mechanical and Civil branches.
- Filters for keyword, branch, semester and resource type.
- Links to the existing subject PDF files in the repository root.
- 24 authored formative questions with topic, branch, subject, difficulty and explanations.
- Practice filters for branch, subject and difficulty.
- Local practice history and integration with the existing bookmark key.
- Shared light/dark theme preference.

## Content integrity
Practice questions are learning exercises, not official previous-year examination questions. The subject PDFs are existing repository assets; the Academic Centre does not claim independent syllabus alignment or institutional endorsement. Learners should check notation, syllabus coverage and examination requirements against their own institution.

## Local data and privacy
Bookmarks use the existing `etudiantassist-bookmarks` localStorage key. Academic practice history is stored under `etudiantassist-academic-attempts` in the current browser. It is not synchronised or backed up. No account, server, AI service or external API is required.

## Validation
Run `npm install`, `npx playwright install --with-deps chromium`, then `npm run test:a11y`. The academic page should be tested in both themes, at mobile widths, with keyboard navigation and with empty/no-result filter states.
