import { WorkItems } from '../work-items';
export const metadata = { title: 'Pull requests' };
export default async function Pulls({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return <WorkItems pulls page={(await searchParams).page}/>;
}
