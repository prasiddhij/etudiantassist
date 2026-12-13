# Security Review

**Review type:** Static source and configuration review  
**Review date:** 2026-12-13  
**Repository baseline:** `main` at the time of review  
**Scope:** Browser-side JavaScript, local backup import, local persistence, external links, package configuration and GitHub Actions workflow.

## Executive Summary

This review identified hardening opportunities in local backup import handling and CI permissions. Defensive changes have been committed. The review did **not** establish a confirmed, independently reproducible security vulnerability that would justify publishing a GitHub Security Advisory.

This is a limited static review, not a penetration test, dependency audit, formal security assessment or guarantee that the application is vulnerability-free.

## Findings and Changes

### 1. Imported workspace backups were insufficiently constrained

**Before:** The workspace accepted a JSON backup after checking only its format marker, version and the presence of a workspace object. Imported arrays and nested skill-progress data were not comprehensively type-checked or size-bounded. A crafted backup could introduce malformed local state, unexpectedly large data, or special object property names into the skill map.

**Risk:** Local data corruption, application errors, excessive browser storage use and unsafe object-key handling. The review did not demonstrate code execution through this import path.

**Change:** The import flow now:
- Rejects files larger than 2 MB.
- Checks the backup and workspace object shapes.
- Validates imported collections and limits their sizes.
- Validates skill progress as bounded arrays of strings or safe integers.
- Rejects dangerous skill-map keys such as `__proto__`, `prototype` and `constructor`.
- Limits merged history and collection sizes.
- Rejects malformed backup data instead of accepting arbitrary structures.

**Status:** Hardening committed. Browser regression testing should be completed in CI and on the deployed site.

### 2. GitHub Actions workflow permissions were implicit

**Before:** The accessibility workflow did not declare an explicit permissions policy.

**Risk:** Workflow token permissions could be broader than necessary if repository or organization defaults were permissive.

**Change:** The workflow now declares `contents: read` at workflow and job level.

**Status:** Committed.

### 3. Dependency update visibility

**Before:** The repository did not contain a Dependabot configuration for npm dependencies or GitHub Actions.

**Risk:** Dependency and workflow-action updates could be overlooked.

**Change:** Added `.github/dependabot.yml` with weekly checks for npm dependencies and GitHub Actions.

**Status:** Committed. Dependabot alerts and security updates may also need to be enabled in repository settings.

### 4. Dynamic HTML construction requires continued care

Some pages build HTML strings using repository-maintained catalogue and question-bank content. Workspace views escape several displayed values, while the homepage and original learning lab also interpolate bundled content into HTML strings.

**Risk:** If untrusted or externally supplied content is ever added to those catalogues, unsafe interpolation could create a cross-site scripting risk.

**Assessment:** The reviewed paths use repository-maintained data in the current implementation. This review did not establish an exploitable path from attacker-controlled input to those templates.

**Recommendation:** Keep catalogue data trusted and reviewed. Prefer DOM APIs such as `textContent` and `createElement` for future user-supplied content. Validate external URL schemes before rendering links.

## Existing Protective Design Choices Observed

- The deployed application is static and has no production API or database in the reviewed architecture.
- User-created planner, bookmark, theme and practice data is stored in browser localStorage.
- The workspace uses HTML escaping in many user-data display paths.
- External links in reviewed research and academic views use `rel="noopener"` or `rel="noopener noreferrer"`.
- The repository has automated Playwright accessibility tests.

These design choices reduce some classes of exposure but do not replace security testing. Browser localStorage is not encrypted storage and should not hold secrets or sensitive student records.

## Remaining Recommendations

1. Add and commit an npm lockfile, then use `npm ci` in CI for reproducible dependency installation.
2. Pin third-party GitHub Actions to verified full commit SHAs and let Dependabot maintain those pins.
3. Run dependency vulnerability checks and review Dependabot alerts.
4. Add automated tests for malformed, oversized and prototype-key backup files.
5. Replace remaining HTML-string interpolation with DOM construction where practical.
6. Validate allowed URL protocols for any future externally sourced links.
7. Enable GitHub private vulnerability reporting and review repository security settings.
8. Perform a separate review of deployed behavior and browser storage/import/export flows.

## Advisory Decision

**No GitHub Security Advisory is being created from this review.** No confirmed vulnerability with a reproducible exploit and established impact was demonstrated. Do not create a draft or published advisory solely to populate the dashboard.

If later testing confirms a vulnerability, report it privately and create a GitHub Security Advisory with verified affected versions, impact, severity, mitigation and remediation details.
