# Architecture

## Phase 1 runtime

```mermaid
flowchart TD
  B[Browser] --> W[Next.js routes]
  W --> S[Workspace services]
  S --> G[GitHub API]
  S --> P[PostgreSQL]
  S --> R[Redis]
```

Next.js hosts the UI and same-origin HTTP routes. `apps/api` contains the reusable server-side query and rate-limit services. `packages/ui` contains the shell. `packages/auth`, `packages/database` and `packages/github` own credentials, persistence and provider reads. The other package boundaries belong to later roadmap phases.

GitHub OAuth uses state, PKCE and a fixed callback origin. The signed-in browser holds an opaque, expiring HttpOnly cookie. PostgreSQL uses its SHA-256 digest as the lookup key. Each session's provider token is encrypted using AES-256-GCM with the session digest as authenticated context. The provider client uses HTTPS, a fixed API origin, a timeout and disabled redirects. Repository requests use account-scoped Redis budgets. The sign-in endpoint uses an instance-wide budget because there is no trusted ingress IP contract yet.

## Data model

The executable schema and initial migration live in `packages/database/prisma`. `User` uses the immutable GitHub user ID as primary key and stores the current login. `Session` is keyed by the cookie digest, belongs to one user and has an indexed expiration. `AuditEvent` belongs to one user and records session creation and logout. Foreign keys cascade on user deletion. `Role` is reserved for future administrative actions. Phase 1 operations apply session ownership and have no administrator API.

| Planned entities | Ownership and constraints |
| --- | --- |
| Workspace, Membership | Composite unique member per workspace. Roles owner, admin, member and viewer. |
| Project, Task, Milestone, Checklist, Note, TimelineEvent | Workspace-owned. Tasks have ordered position and version. |
| ProviderConnection, RepositoryRef, Collection, CollectionEntry | Provider identity and external IDs are unique within workspace and connection. Credentials encrypted separately. |
| Deployment, Environment, Domain, DNSObservation | Mutable operations use approval IDs. Observations carry provider timestamps and source. |
| ApiCollection, ApiRequest, Monitor, Probe, StatusPage | Monitors bind to separately validated destinations. Secrets are references. Probe retention and timeouts are bounded. |
| Document, DocumentRevision, Snippet | Workspace-owned. Revisions are append-only with unique document and version pairs. |
| Approval, ProviderMutation, Notification | Approval binds actor, action, target, payload digest and expiry. One-time consumption and idempotency protect against retries. |
| MetricObservation, Finding, WorkflowRun | Workspace and provenance are mandatory. Coverage distinguishes unavailable metrics from observed zeros. |

Every shared-entity query must include the workspace ID or traverse a verified membership relation. Keep provider mutations behind a service that checks active membership, approval ownership and exact payload digest in a transaction. Use background jobs only after there is a concrete polling, notification or mutation workload. Restrict outbound API monitoring through a separate egress policy with DNS/IP validation and redirect handling. Generic provider requests and untrusted executable MDX are outside Phase 1.
