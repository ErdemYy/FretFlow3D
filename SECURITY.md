# Security Policy

## Reporting a vulnerability

Please report security concerns privately through GitHub's **Security** tab using a private vulnerability report, if that feature is enabled for the repository. Do not open a public issue containing exploit details, credentials, personal data, or sensitive logs.

Include the affected commit, platform, reproduction steps, observed impact, and the minimum evidence needed to investigate. Remove tokens, signing material, device identifiers, and unrelated personal information from attachments.

## Supported state

Security fixes are evaluated against the latest commit on the default branch. This project has not completed production release acceptance and does not currently publish a formal support window or security service-level agreement.

## Security and privacy boundaries

- Live listening is optional, foreground-only, and off by default.
- Raw PCM is processed locally and must not be recorded, persisted, uploaded, or placed in application state.
- Low-energy or low-confidence observations are rejected rather than scored.
- Repository checks exclude local environment files, signing keys, certificates, keystores, generated native projects, and license-uncertain asset intake.
- Dependency advisories and residual release risks are tracked in `docs/SECURITY_TRIAGE.md` and `docs/RELEASE_BLOCKERS.md`.

Never commit credentials. If a credential is exposed, revoke it at its provider first, then contact the maintainer with the affected commit/path so repository history can be assessed safely.
