# Installation

Use Node.js 24, npm, PostgreSQL 17 and Redis 7 for local development. Docker Compose can provision the full stack. Create a dedicated [GitHub OAuth application](https://github.com/settings/developers) with a callback ending in `/api/auth/callback`. For the default local port, use `http://localhost:3000/api/auth/callback`.

Copy `.env.example` to `.env`. Set the OAuth client ID and secret, the exact browser origin without a trailing slash, and a credential key generated with `openssl rand -hex 32`. Keep that key and the client secret in the host’s secret store in production. Phase 1 requests public GitHub data with an unscoped token. An OAuth app previously granted broader scopes may need to be revoked or replaced before signing in.

## Local

Run PostgreSQL and Redis, create the database named in `DATABASE_URL`, then run:

```sh
npm ci
npm run db:migrate
npm run dev
```

Visit `http://localhost:3000`. Use the same host spelling in the browser and `APP_ORIGIN`.

## Docker Compose

Set `POSTGRES_PASSWORD` and set `DATABASE_URL` to `postgresql://devhub:<url-encoded-password>@postgres:5432/devhub?schema=public`. Set `REDIS_URL=redis://redis:6379`. Run `docker compose up --build`. Compose runs migrations before starting the web service. PostgreSQL and Redis stay on the Compose network. The web port binds to loopback.

For a cloud or public self-host install, use HTTPS at the ingress and configure the canonical HTTPS origin and matching GitHub callback. Run migrations as a single release job and back up PostgreSQL before applying schema changes. `/api/v1/health` is a process liveness probe. Validate sign-in and GitHub reads separately before routing traffic. Rotate the encryption key by invalidating existing sessions first. A GitHub token can be revoked from the user's GitHub OAuth settings.

## Restart without losing local data

For [Docker Compose](#docker-compose), note a sample record in the development database. From the same project directory run:

```sh
docker compose stop
docker compose start
docker compose ps
curl -fsS http://localhost:3000/api/v1/health
```

Keep the same containers, volumes, project name and environment settings. Avoid volume removal or database resets. If the web service is still starting, wait for startup to finish and retry the probe.

For [local development](#local), stop the dev server with Ctrl+C, leave PostgreSQL and Redis running and run `npm run dev` again with the same environment. Use the same health check. In either setup, reopen the app and verify the sample record is still present. The health endpoint alone only confirms process liveness.
