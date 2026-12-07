import { RepositoryList } from '../views';

export const metadata = { title: 'Stars' };

export default async function Stars({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  return <section className="stack"><h1>Stars</h1><p>Your public starred repositories on GitHub.</p><RepositoryList kind="stars" page={page}/></section>;
}
