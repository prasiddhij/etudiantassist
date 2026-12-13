# Security Policy

## Supported Versions

Security fixes are intended for the latest code on the default branch (`main`). Older commits, forks and deployed copies may not receive updates.

| Version | Supported |
| --- | --- |
| Latest code on `main` | Yes |
| Older commits and releases | No |

## Reporting a Vulnerability

Please do not disclose suspected vulnerabilities in public issues, pull requests, discussions or social-media posts.

Use GitHub's **Report a vulnerability** option in this repository's Security tab to submit a private vulnerability report, if private vulnerability reporting is enabled. If that option is unavailable, contact the maintainer privately through the contact links on the maintainer's GitHub profile:

https://github.com/prasiddhij

Include, where possible:

- A concise description of the issue and potential impact.
- The affected page, file, component, commit or deployed version.
- Reproduction steps or a minimal proof of concept.
- Relevant logs or screenshots, with personal data and secrets removed.
- A suggested mitigation, if known.

Please allow reasonable time for investigation and remediation before public disclosure. Only test systems and data for which you have authorization. Do not conduct denial-of-service testing, social engineering or destructive testing.

## Scope and Security Considerations

etudiantassist is currently a static, browser-based educational platform. It does not currently provide a production API or database.

- **Browser storage:** Bookmarks, theme preferences, planner entries, practice history, notes, project progress and other workspace records are stored in browser localStorage on the current device. They are not account-synchronised and should not be treated as encrypted or secure storage.
- **Local data exports:** JSON backup and CSV export files may contain user-created academic or planning information. Store and share these files carefully.
- **Imported data:** Treat imported JSON backups and other user-supplied files as untrusted input. Validate structure and values before processing.
- **Research and citations:** Citation drafts and local metadata-review declarations are not independent verification of publisher records. Check sources before relying on them.
- **Third-party links:** External scholarly resources and other linked websites are outside this repository's control.
- **Secrets:** Do not commit passwords, API keys, access tokens or private credentials to source files, issues or screenshots.
- **Personal information:** Avoid storing sensitive personal information or identifiable student records in the application.

## Security Response

The maintainer will review reports as time and availability permit, may request additional information, and will work to validate and address confirmed issues. A report should not be considered confirmed until it has been investigated.

## Disclosure

Confirmed vulnerabilities may be documented through GitHub Security Advisories when appropriate. Do not claim that a vulnerability has been fixed until a change has been implemented and verified.
