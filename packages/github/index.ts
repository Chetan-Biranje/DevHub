export type Repository = {
  id: number; full_name: string; description: string | null; html_url: string;
  language: string | null; default_branch: string; stargazers_count: number;
  archived: boolean; fork: boolean; updated_at: string; license: { spdx_id: string } | null;
};
export type Item = { name?: string; title?: string; tag_name?: string; number?: number; sha?: string; status?: string; conclusion?: string; pull_request?: unknown; commit?: { message: string }; html_url?: string };
export const sections = {
  branches: 'Branches', commits: 'Commits', issues: 'Issues', pulls: 'Pull requests',
  releases: 'Releases', 'actions/runs': 'Actions',
} as const;
export type Section = keyof typeof sections;

export const validRepo = (value: string) => /^[a-z\d_-][a-z\d_.-]{0,99}$/i.test(value);
export const pageNumber = (value?: string) => /^\d{1,3}$/.test(value ?? '') ? Math.max(1, Number(value)) : 1;

export class GitHubError extends Error {
  constructor(readonly status: number) {
    super(status === 404 ? 'GitHub could not find this resource.' : [403, 429].includes(status) ? 'GitHub restricted this request or its rate limit was reached.' : 'GitHub data is temporarily unavailable.');
  }
}

export async function github<T>(path: string, token: string, params?: Record<string, string>) {
  const url = new URL('https://api.github.com');
  url.pathname = path;
  url.search = new URLSearchParams(params).toString();
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new GitHubError(response.status);
  return { data: await response.json() as T, more: response.headers.get('link')?.includes('rel="next"') ?? false };
}

export function githubLink(value?: string) {
  if (!value) return undefined;
  try {
    return new URL(value).origin === 'https://github.com' ? value : undefined;
  } catch { return undefined; }
}
