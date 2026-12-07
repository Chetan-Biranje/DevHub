import { session } from '@devhub/auth';
import { GitHubError, pageNumber } from '@devhub/github';
import { repositoryList, WorkspaceRateLimit } from '@api/repositories';

export async function GET(request: Request) {
  try {
    const account = await session();
    if (!account) return Response.json({ error: 'Sign-in required.' }, { status: 401 });
    const url = new URL(request.url);
    return Response.json(await repositoryList(account.user, account.token(), 'owned', (url.searchParams.get('q') ?? '').slice(0, 100), pageNumber(url.searchParams.get('page') ?? undefined)));
  } catch (error) {
    const status = error instanceof WorkspaceRateLimit ? 429 : error instanceof GitHubError && error.status === 422 ? 422 : 503;
    return Response.json({ error: 'Repository data unavailable.' }, { status });
  }
}
