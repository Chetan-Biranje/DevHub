import Link from 'next/link';
import { session } from '@devhub/auth';
import { github, pageNumber, type Item } from '@devhub/github';
import { allow } from '@api/rate';
import { External, SignInPanel } from './views';

export async function WorkItems({ pulls, page }: { pulls: boolean; page?: string }) {
  const title = pulls ? 'Pull requests' : 'Issues';
  const account = await session();
  const number = pageNumber(page);
  let data: { items: Item[] } | null = null;
  let more = false;
  if (account) {
    try {
      if (await allow(`github:${account.user.id}`, 90, 60)) {
        ({ data, more } = await github<{ items: Item[] }>('/search/issues', account.token(), {
          q: `is:${pulls ? 'pr' : 'issue'} author:${account.user.login}`, sort: 'updated', per_page: '20', page: String(number),
        }));
      }
    } catch { /* The page renders the unavailable state. */ }
  }
  return <section className="stack"><h1>{title}</h1><p>Public {title.toLowerCase()} you authored on GitHub.</p>{account ? <div className="panel">
    {data?.items.length ? <ul className="list">{data.items.map(item => <li key={item.html_url}><External url={item.html_url}>{item.title}</External></li>)}</ul> : <p role="status">{data ? 'No entries on this page.' : 'GitHub data is unavailable.'}</p>}
    {(more || number > 1) && <div className="actions">{number > 1 && <Link className="button" href={'?page=' + (number - 1)}>Previous</Link>}<span>Page {number}</span>{more && number < 50 && <Link className="button" href={'?page=' + (number + 1)}>Next</Link>}</div>}
  </div> : <SignInPanel/>}</section>;
}
