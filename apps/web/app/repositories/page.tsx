import { RepositoryList } from '../views';

export const metadata = { title: 'Repositories' };

export default async function Repositories({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const { q, page } = await searchParams;
  return <section className="stack"><h1>Repositories</h1><p>Public repositories you own on GitHub.</p><RepositoryList kind="owned" query={q} page={page}/></section>;
}
