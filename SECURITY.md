# Security Policy

During pre-release development, security fixes target the `main` branch.

## Report privately

Use [GitHub private vulnerability reporting](https://github.com/Chetan-Biranje/DevHub/security/advisories/new) when enabled. If the reporting form is unavailable, ask a maintainer for a private contact method and keep vulnerability details out of public issues.

Include the affected version or commit, the affected component, the impact, and evidence you can share safely. Remove secrets and personal information from logs and attachments.

The maintainer aims to acknowledge reports within 7 calendar days and give an initial status update within 14 calendar days. The fix timeline depends on severity and complexity. The maintainer coordinates disclosure with the reporter where possible.

## Self-hosting

Use a dedicated GitHub OAuth app, an HTTPS public origin and a private database and Redis instance. Review OAuth grants regularly. Keep credential keys out of source control, and rotate them if exposed. See [the installation guide](docs/INSTALL.md) for session invalidation and GitHub token revocation.
