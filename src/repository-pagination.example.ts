import { pageNumber } from '../packages/github/index.ts';

export function repositoryPageUrl(page?: string) {
  const query = new URLSearchParams({ page: String(pageNumber(page)) });
  return '/api/v1/repositories?' + query;
}

if (import.meta.main) {
  console.log(repositoryPageUrl(process.argv[2]));
}
