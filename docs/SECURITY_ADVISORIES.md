# Security Advisories

## Purpose

This document explains how security issues affecting etudiantassist should be assessed, remediated and disclosed. It is a disclosure framework, not a record of a known vulnerability.

**Advisory status:** No verified security advisory is published by this document. This does not guarantee that the application is free of vulnerabilities.

## Reporting

Report suspected vulnerabilities privately using the process in [SECURITY.md](../SECURITY.md). Do not post exploit details, credentials, personal information or private backup files in public issues or discussions.

A useful report includes the affected page or component, commit or deployed version, impact, safe reproduction steps and supporting evidence with sensitive data removed. Test only systems and data for which you have permission.

## Triage and Response

For each report, the maintainer should:

1. Acknowledge receipt when reasonably possible.
2. Reproduce and assess the report in a controlled environment.
3. Identify affected components and versions.
4. Assess severity, exploitability and potential impact.
5. Develop a mitigation or fix.
6. Add or update regression tests where appropriate.
7. Coordinate disclosure with the reporter.
8. Publish a GitHub Security Advisory when the issue is confirmed and public disclosure is appropriate.
9. Document affected versions, fixed versions, workarounds and relevant commits.
10. Close the advisory after remediation and verification, where applicable.

Do not publish sensitive exploit details before users have a reasonable opportunity to apply a fix.

## Project-Specific Review Areas

etudiantassist is currently a static, browser-based educational platform. It stores user-created information in browser localStorage and does not currently provide a production API or database.

Security reviews should consider:

- Safe handling and validation of imported JSON backup data.
- Safe rendering of user-created notes, imported values and catalogue content.
- Browser localStorage limitations and exposure on shared devices.
- Handling of CSV exports and JSON backups, which may contain personal academic or planning information.
- Dependency maintenance and GitHub Actions workflow permissions.
- External links and the boundary between this repository and third-party websites.
- Avoiding secrets and identifiable student information in commits, reports and screenshots.

Do not assume that browser localStorage is encrypted or suitable for sensitive information. Do not use identifiable student records as test data.

## Advisory Record Template

Use this template only for a confirmed issue. Replace all placeholders with verified details; do not publish speculative claims.

- **Title:** [Concise vulnerability title]
- **GHSA ID:** [GitHub-assigned identifier, if applicable]
- **Status:** [Under investigation / Confirmed / Patched / Closed]
- **Affected versions or commits:** [Verified range]
- **Fixed version or commit:** [Verified fix]
- **Severity:** [Assessed severity and rationale]
- **Affected component:** [Page, script, workflow or dependency]
- **Impact:** [Evidence-based description]
- **Mitigation:** [Practical user guidance]
- **Remediation:** [Fix and regression-test references]
- **Disclosure date:** [Date]
- **Acknowledgement:** [Reporter attribution, only with consent]

## Publication

GitHub Security Advisories should be created through the repository's Security section for actual, verified vulnerabilities. GitHub assigns the GHSA identifier and provides the advisory publication workflow. This document does not itself create a GitHub advisory or assign a GHSA ID.

## Important

This framework does not certify that the repository has undergone a professional security audit, does not claim that vulnerabilities have been discovered or fixed, and does not replace GitHub's Security Advisories feature.
