import { randomBytes } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { digest, nonce, seal, unseal } from '../../packages/auth/crypto';
import { github, githubLink, pageNumber, validRepo } from '../../packages/github';

describe('credential protection', () => {
  it('authenticates ciphertext, key and session binding', () => {
    const key = randomBytes(32);
    const context = digest(nonce());
    const encrypted = seal('provider secret', key, context);
    expect(unseal(encrypted, key, context)).toBe('provider secret');
    expect(seal('provider secret', key, context)).not.toBe(encrypted);
    expect(() => unseal(encrypted, randomBytes(32), context)).toThrow();
    expect(() => unseal(encrypted, key, 'different session')).toThrow();
    expect(() => unseal(encrypted + 'abcdefgh', key, context)).toThrow();
  });

  it('produces SHA-256 PKCE challenges', () => {
    expect(digest('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk')).toBe('E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM');
  });
});

describe('GitHub inputs', () => {
  it('validates slugs and bounds pagination', () => {
    expect(validRepo('Chetan-Biranje')).toBe(true);
    expect(validRepo('..')).toBe(false);
    expect(validRepo('a/b')).toBe(false);
    expect(pageNumber('0')).toBe(1);
    expect(pageNumber('1000')).toBe(1);
    expect(pageNumber('25')).toBe(25);
  });

  it('only permits external links on GitHub', () => {
    expect(githubLink('https://github.com/owner/repo')).toBeDefined();
    expect(githubLink('https://github.com.example.test')).toBeUndefined();
    expect(githubLink('javascript:alert(1)')).toBeUndefined();
  });

  it('keeps provider requests on the GitHub API origin and disables redirects', async () => {
    const original = globalThis.fetch;
    let url: URL | undefined;
    let init: RequestInit | undefined;
    globalThis.fetch = async (input, options) => {
      url = new URL(input.toString());
      init = options;
      return new Response('[]', { headers: { link: '<https://api.github.com/user/repos?page=2>; rel="next"' } });
    };
    try {
      const result = await github('//example.test/list', 'test-token');
      expect(url?.origin).toBe('https://api.github.com');
      expect(init?.redirect).toBe('error');
      expect(result.more).toBe(true);
    } finally {
      globalThis.fetch = original;
    }
  });
});
