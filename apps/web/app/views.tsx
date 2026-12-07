import Link from 'next/link';
import { Github } from 'lucide-react';
import { config, session } from '@devhub/auth';
import { githubLink, pageNumber, type Repository } from '@devhub/github';
import { repositoryList, WorkspaceRateLimit } from '@api/repositories';

export function Connect() {
  return config() ? <Link href="/api/auth/login" className="button primary"><Github size={18}/>Sign in with GitHub</Link>
    : <Link href="/settings" className="button primary"><Github size={18}/>GitHub setup</Link>;
}

export function SignInPanel() {
  return <section className="panel"><h2>Connect GitHub</h2><p>Sign in to see your public repositories and starred projects.</p><div className="actions"><Connect/></div></section>;
}

export function RepositoryLink({ repo }: { repo: Repository }) {
  const [owner, name] = repo.full_name.split('/');
  return <Link href={'/repositories/' + encodeURIComponent(owner) + '/' + encodeURIComponent(name)}>{repo.full_name}</Link>;
}

export async function RepositoryList({ kind, query, page, compact }: { kind: 'owned' | 'stars'; query?: string; page?: string; compact?: boolean }) {
  const account = await session();
  if (!account) return <SignInPanel/>;
  const number = pageNumber(page);
  const q = (query ?? '').trim().slice(0, 100);
  const pathname = kind === 'owned' ? '/repositories' : '/stars';
  const link = (value: number) => pathname + '?' + new URLSearchParams({ page: String(value), ...(q ? { q } : {}) });
  let result;
  try {
    result = await repositoryList(account.user, account.token(), kind, q, number);
  } catch (error) {
    return <div className="panel" role="status">{error instanceof WorkspaceRateLimit ? 'Request limit reached. Try again in a minute.' : 'GitHub repository data is unavailable.'}</div>;
  }
  return <>
    {kind === 'owned' && !compact && <form action={pathname} className="filter"><label>Search your repositories<input name="q" type="search" defaultValue={q} maxLength={100}/></label><button className="button">Search</button>{q && <Link href={pathname} className="button">Clear</Link>}</form>}
    <div className="panel">
      {result.data.length ? <ul className="list">{(compact ? result.data.slice(0, 5) : result.data).map(repo => <li key={repo.id}><div className="row"><RepositoryLink repo={repo}/><span className="muted">{repo.language ?? 'Language unavailable'} · {repo.stargazers_count} stars</span></div>{repo.description && <p>{repo.description}</p>}</li>)}</ul> : <p>No repositories on this page.</p>}
      {!compact && (number > 1 || result.more) && <nav className="actions" aria-label="Repository pages">
        {number > 1 && <Link className="button" href={link(number - 1)}>Previous</Link>}
        <span className="muted">Page {number}</span>
        {result.more && number < 999 && <Link className="button" href={link(number + 1)}>Next</Link>}
      </nav>}
    </div>
  </>;
}

export function External({ url, children }: { url?: string; children: React.ReactNode }) {
  const safeUrl = githubLink(url);
  return safeUrl ? <a href={safeUrl}>{children}</a> : <>{children}</>;
}
