import Link from 'next/link';
import { notFound } from 'next/navigation';
import { session } from '@devhub/auth';
import { github, GitHubError, pageNumber, sections, validRepo, type Item, type Repository, type Section } from '@devhub/github';
import { allow } from '@api/rate';
import { External, SignInPanel } from '../../../views';

export default async function Details({ params, searchParams }: { params: Promise<{ owner: string; repo: string }>; searchParams: Promise<{ section?: string; page?: string }> }) {
  const [{ owner, repo }, { section, page }] = await Promise.all([params, searchParams]);
  if (!validRepo(owner) || !validRepo(repo)) notFound();
  const active = section && Object.hasOwn(sections, section) ? section as Section : 'branches';
  const number = pageNumber(page);
  const account = await session();
  if (!account) return <section className="stack"><h1>Repository</h1><SignInPanel/></section>;
  const pathname = `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  let metadata;
  try {
    if (!await allow(`github:${account.user.id}`, 90, 60)) throw new Error();
    metadata = (await github<Repository>(pathname, account.token())).data;
  } catch (error) {
    if (error instanceof GitHubError && error.status === 404) notFound();
    return <section className="stack"><h1>Repository</h1><div className="panel" role="status">Repository data is currently unavailable.</div></section>;
  }
  const result = await github<Item[] | { workflow_runs: Item[] }>(pathname + '/' + active, account.token(), {
    per_page: '20', page: String(number), ...(active === 'issues' || active === 'pulls' ? { state: 'all' } : {}),
  }).catch(error => active === 'commits' && error instanceof GitHubError && error.status === 409 ? { data: [] as Item[], more: false } : null);
  const items = result && (Array.isArray(result.data) ? result.data : result.data.workflow_runs);
  const href = (tab: Section, currentPage = 1) => '?' + new URLSearchParams({ section: tab, page: String(currentPage) });
  return <section className="stack"><h1>{metadata.full_name}</h1>
    <div className="panel"><div className="row"><h2>Overview</h2><External url={metadata.html_url}>Open on GitHub</External></div>
      {metadata.description && <p>{metadata.description}</p>}
      <p>{metadata.language ?? 'Language unavailable'} · {metadata.stargazers_count} stars · Default branch {metadata.default_branch} · {metadata.archived ? 'Archived' : 'Active'}{metadata.fork && ' · Fork'}</p>
      <p>License {metadata.license?.spdx_id ?? 'unavailable'} · Updated {new Date(metadata.updated_at).toLocaleDateString('en-GB', { timeZone: 'UTC' })}</p>
    </div>
    <nav className="actions" aria-label="Repository sections">{Object.entries(sections).map(([key, label]) => <Link href={href(key as Section)} className="button" aria-current={key === active ? 'page' : undefined} key={key}>{label}</Link>)}</nav>
    <div className="panel"><h2>{sections[active]}</h2>
      {items && items.some(item => !item.pull_request) ? <ul className="list">{items.filter(item => !item.pull_request).map((item, index) => <li key={item.sha ?? item.number ?? index}><External url={item.html_url}>{item.title ?? item.name ?? item.tag_name ?? item.commit?.message.split('\n')[0] ?? item.sha ?? 'Untitled'}</External>{item.status && <p>{item.conclusion ?? item.status}</p>}</li>)}</ul> : <p role="status">{result ? 'No entries on this page.' : 'GitHub data for this section is unavailable.'}</p>}
      {(number > 1 || result?.more) && <div className="actions">{number > 1 && <Link className="button" href={href(active, number - 1)}>Previous</Link>}<span>Page {number}</span>{result?.more && number < 999 && <Link className="button" href={href(active, number + 1)}>Next</Link>}</div>}
    </div>
  </section>;
}
