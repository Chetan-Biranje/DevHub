import { expect, test } from 'vitest';
import { repositoryPageUrl } from '../../src/repository-pagination.example';

test('builds a repository URL with a validated page number', () => {
  expect(repositoryPageUrl('3')).toBe('/api/v1/repositories?page=3');
  expect(repositoryPageUrl('bad-input')).toBe('/api/v1/repositories?page=1');
});
