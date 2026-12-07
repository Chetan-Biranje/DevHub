# Contributing

Use Node.js 24 and follow [the installation guide](docs/INSTALL.md). Open an issue for product or architecture changes. Keep pull requests focused and document changes to provider scopes, database migrations and environment variables.

Before requesting review, run lint, type checking, unit tests, the production build and Playwright. Use controlled test fixtures for network tests and keep real credentials out of commits. Describe verification limits in the pull request.

## Fork and open a pull request

1. Fork [DevHub](https://github.com/Chetan-Biranje/DevHub) and clone your fork.
2. Create a branch with `git switch -c fix/repository-list`, using a name that describes your change.
3. Implement and verify the change. Review the staged diff with `git diff --cached` before committing.
4. Commit with a short message describing the change and push the branch to your fork.
5. Open a pull request against `Chetan-Biranje/DevHub:main`. Explain what changed, list the checks you ran, and link any related issue.

Read the [Code of Conduct](CODE_OF_CONDUCT.md) before participating.
