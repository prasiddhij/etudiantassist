# Contributing to EtudiantAssist

Thank you for considering a contribution.

Contributions should make the platform more useful, accessible, accurate and maintainable for engineering students.

## Good areas to contribute

- Fix broken resource links or incorrect catalogue metadata.
- Improve keyboard navigation, screen-reader support and responsive layouts.
- Add or improve educational explanations and formative practice questions.
- Report defects in calculators, simulations or study tools.
- Improve documentation and automated tests.

## Before opening an issue

- Search existing issues to avoid duplicates.
- Include the page or module affected and clear reproduction steps.
- For resource corrections, include the authoritative source URL and relevant course or subject context.
- Do not upload copyrighted course material unless redistribution is permitted.
- Do not include private student records, credentials or personal information.

## Local development

1. Fork and clone the repository.
2. Start a local server with `python -m http.server 8000`.
3. Open `http://localhost:8000`.
4. Install test dependencies with `npm install` and Playwright browsers with `npx playwright install`.
5. Run accessibility tests with `npm run test:a11y`.

## Pull request checklist

- [ ] The change is focused and documented.
- [ ] Existing responsive layouts remain usable.
- [ ] Keyboard interaction has been considered.
- [ ] Tests have been run or the reason they could not be run is stated.
- [ ] No secrets, private records or unauthorised copyrighted materials are included.

By contributing, you agree that your contributions are provided under the repository's existing licence.
