# DevHub

**Your Entire Developer Workspace.** An open-source, self-hostable developer workspace by ShadeX. Planned website: `chetanbiranje.dev`.

DevHub 0.1.0 is a Phase 1 development release. Sign in with a GitHub OAuth app to browse public repositories, stars, organizations, issues and pull requests. Repository details show branches, commits, issues, pull requests, releases and GitHub Actions status when available. All GitHub operations in this release are read-only. No provider data is seeded.

The stack is Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma and Redis. See the [installation guide](docs/INSTALL.md) to start locally or with Docker Compose.

| Reference | Contents |
| --- | --- |
| [Product requirements](docs/PRD.md) | Scope, user workflows and acceptance criteria |
| [Architecture](docs/ARCHITECTURE.md) | Runtime, trust boundaries and data model |
| [OpenAPI](docs/openapi.yaml) | Phase 1 HTTP contract |
| [Design system](docs/DESIGN.md) | Visual rules and accessibility |
| [Roadmap](docs/ROADMAP.md) | Release sequence and dependency gates |
| [Integration guide](docs/INTEGRATIONS.md) | Provider contracts and safety requirements |

## Quick start

Use Node.js 24. Follow the [installation guide](docs/INSTALL.md) to configure PostgreSQL, Redis and GitHub OAuth, then run:

```sh
npm ci
npm run db:migrate
npm run dev
```

Open http://localhost:3000, sign in with GitHub, and choose **Repositories**. Open a repository to view its branches, commits or workflow runs. See the [starter example](docs/getting-started.md) for a command that runs without credentials.

## Screenshots

![DevHub home screen in dark mode, showing the workspace navigation and GitHub setup](docs/images/dashboard.jpg)

DevHub home screen before connecting a GitHub account.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Run `npx playwright install chromium` followed by `npm run test:e2e` for the browser and accessibility checks.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md), [SECURITY.md](SECURITY.md) and [CHANGELOG.md](CHANGELOG.md).

## License

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for attribution.

## First contribution

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow. Start with [this documentation issue](https://github.com/Chetan-Biranje/DevHub/issues/2).

## AI assistance

AI tools may assist with work in this repository. Contributors should review and verify AI-assisted changes before submitting them.
