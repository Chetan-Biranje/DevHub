# Security

DevHub is in pre-release. Report vulnerabilities privately through the repository's GitHub private vulnerability reporting when enabled. Include the version, affected behavior and remediation details. Remove secrets from log extracts and attachments.

Use a dedicated GitHub OAuth app, an HTTPS public origin and a private database and Redis instance. Review OAuth grants regularly. Keep credential keys out of source control, and rotate them if exposed. See [the installation guide](docs/INSTALL.md) for session invalidation and GitHub token revocation.
