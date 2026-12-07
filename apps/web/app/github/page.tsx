import { session } from '@devhub/auth';
import { github } from '@devhub/github';
import { allow } from '@api/rate';
import { External, SignInPanel } from '../views';

export const metadata = { title: 'GitHub' };

export default async function GitHub() {
  const account = await session();
  if (!account) return <section className="stack"><h1>GitHub</h1><SignInPanel/></section>;
  let results;
  try {
    if (!await allow(`github:${account.user.id}`, 90, 60)) throw new Error();
    results = await Promise.all([
      github<{ html_url: string; public_repos: number; name: string | null }>('/user', account.token()),
      github<{ id: number; login: string }[]>(`/users/${encodeURIComponent(account.user.login)}/orgs`, account.token(), { per_page: '30' }),
    ]);
  } catch {
    return <section className="stack"><h1>GitHub</h1><div className="panel" role="status">GitHub profile data is unavailable.</div></section>;
  }
  const [profile, orgs] = results;
    return <section className="stack"><h1>GitHub</h1>
      <div className="panel"><h2>{profile.data.name ?? account.user.login}</h2><p><External url={profile.data.html_url}>@{account.user.login}</External></p><p>{profile.data.public_repos} public repositories</p></div>
      <div className="panel"><h2>Public organizations</h2>{orgs.data.length ? <ul className="list">{orgs.data.map(org => <li key={org.id}><External url={'https://github.com/' + encodeURIComponent(org.login)}>{org.login}</External></li>)}</ul> : <p>No public organizations found.</p>}{orgs.more && <p>Showing the first 30 organizations.</p>}</div>
    </section>;
}
