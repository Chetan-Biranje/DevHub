# Product requirements

## Users and outcomes

DevHub serves developers who need one entry point for their GitHub work and small engineering teams who self-host their tooling. The first workflow is to sign in, locate a repository, and understand its recent changes or workflow status. Later releases connect project plans, operational services and engineering knowledge using the same workspace.

| Area | User workflow | Acceptance criteria |
| --- | --- | --- |
| GitHub | Browse owned repositories and stars, search repositories, inspect metadata, branches, commits, issues, pull requests, releases and Actions. | Results come from GitHub. Paginate lists, filter PRs out of the issues endpoint, identify unavailable sections and support public organizations. Health checks, contribution analytics, dependency and documentation exploration are follow-on work. |
| Projects | Create projects, link repositories and deployments, order Kanban tasks, set milestones and record notes, checklists, diagrams and roadmap entries. | Workspace roles gate edits. Concurrent task updates use a version check. Project and task changes appear on the activity timeline. |
| Stars | Group existing stars by purpose and save custom collections. | Classify from repository topics, language and description, expose uncategorized results and preserve manual overrides. Store collections in DevHub. |
| Deployments | Inspect Vercel, Netlify, Render, Cloudflare, Railway and authorized Docker deployments. | Normalize status, previews, timestamps, environments, build logs and notifications. Trigger and rollback require a scoped approval and audit record. |
| Domains | Inspect domains, DNS, subdomains, redirects, SSL and expiry. | Identify provider and observation time, distinguish unsupported expiry data from expired records and require approval for DNS writes. |
| Toolbox | Format JSON, YAML, XML and SQL. Encode Base64 and URLs. Generate UUIDs and hashes. Convert times and colors. Test regex, edit Markdown, inspect JWT metadata, compare text, view OpenAPI, build cron and HTTP requests, and validate environment files. | Process local tools in the browser. Bound CPU-heavy operations and keep sensitive values out of history. JWT inspection presents metadata without implying signature validation. |
| APIs | Save collections and environments, import OpenAPI, inspect responses and configure health monitors and status pages. | Execute server requests only for authorized destinations. Redact credentials and apply time, size and network limits. Health alerts include an observation timestamp. |
| Documentation | Author and search Markdown or trusted MDX, manage snippets, diagrams, API references, templates and versions, and export content. | Untrusted documents render as sanitized Markdown. Version changes are attributable and exports respect access scope. |
| AI assistant | Explain repositories, review code, plan projects, summarize issues and PRs, draft release notes and suggest tasks. | Support configured cloud and local providers. MCP tools default to read access. A repository or code mutation requires specific approval. |
| Analytics | Review contribution, PR and issue metrics, build success, deployments, API availability, project progress, ShadeGuard findings and ShadeFlow activity. | Show provenance, time window and missing-data state. Report zero only with observed coverage. |
| Cross-cutting UX | Open the right destination from a responsive workspace, keyboard command menu or global search. | Dark and light modes, loading and empty states, keyboard focus and mobile navigation work. Notification center arrives with operational connectors. |

## Release criteria

Phase 1 requires a successful OAuth round trip against a configured GitHub app, migrated PostgreSQL, usable Redis limits, verified route protection, and browser coverage on mobile and desktop. Public deployment requires successful verification and explicit approval. Later write-capable phases must verify authorization, scoped confirmation, audit logging, retries and account isolation before release.
