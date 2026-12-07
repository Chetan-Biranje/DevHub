import { allow } from './rate';
import { github, type Repository } from '../../packages/github';

export class WorkspaceRateLimit extends Error {}

export async function repositoryList(
  account: { id: string; login: string }, token: string, kind: 'owned' | 'stars', query: string, page: number,
) {
  if (!await allow(`github:${account.id}`, 90, 60)) throw new WorkspaceRateLimit();
  const params = { page: String(page), per_page: '20' };
  if (kind === 'owned' && query) {
    const safeQuery = query.replace(/[^a-z\d_. -]+/gi, ' ').trim();
    if (!safeQuery) return { data: [], more: false };
    const { data, more } = await github<{ items: Repository[] }>('/search/repositories', token, {
      ...params, q: `${safeQuery} in:name,description user:${account.login}`,
    });
    return { data: data.items, more };
  }
  return github<Repository[]>(kind === 'stars' ? '/user/starred' : '/user/repos', token,
    kind === 'stars' ? params : { ...params, affiliation: 'owner', sort: 'updated' });
}
