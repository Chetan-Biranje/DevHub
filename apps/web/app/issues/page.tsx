import { WorkItems } from '../work-items';
export const metadata = { title: 'Issues' };
export default async function Issues({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <WorkItems pulls={false} page={(await searchParams).page}/>;
}
