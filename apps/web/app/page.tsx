import Link from 'next/link';
import { ArrowUpRight, Boxes, FolderGit2, Github, Star } from 'lucide-react';
import { session } from '@devhub/auth';
import { Connect, RepositoryList } from './views';

const destinations = [
  ['/repositories', 'Repositories', 'Search repositories and review branches, commits and workflows.', FolderGit2],
  ['/stars', 'Stars', 'Browse the repositories you have saved on GitHub.', Star],
  ['/github', 'GitHub', 'View your GitHub profile and public organizations.', Github],
] as const;

export default async function Home({ searchParams }: { searchParams: Promise<{ auth?: string }> }) {
  const [account, params] = await Promise.all([session(), searchParams]);
  return <>
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">ShadeX / DevHub</span>
        <h1>Your Entire Developer Workspace.</h1>
        <p>{account ? `Signed in as @${account.user.login}.` : 'Connect GitHub to browse repositories, saved projects and engineering activity in one place.'}</p>
        {params.auth === 'failed' && <p role="alert">GitHub sign-in didn’t complete. Check the OAuth configuration and try again.</p>}
        <div className="actions">{account ? <Link className="button primary" href="/repositories">Browse repositories <ArrowUpRight size={16}/></Link> : <Connect/>}</div>
      </div>
      <div className="hero-art" aria-hidden="true"><Boxes size={112} strokeWidth={0.85}/></div>
    </section>
    <section className="section">
      <h2>Explore workspace</h2>
      <div className="grid-cards">{destinations.map(([href, label, description, Icon]) => <Link className="tile" href={href} key={href}>
        <span className="tile-icon"><Icon size={20}/></span><div><h3>{label}</h3><p>{description}</p></div>
      </Link>)}</div>
    </section>
    {account && <section className="section stack"><h2>Public repositories</h2><RepositoryList kind="owned" compact/></section>}
  </>;
}
