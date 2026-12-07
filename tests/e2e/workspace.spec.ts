import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('navigate with keyboard and switch themes', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Your Entire Developer Workspace.' })).toBeVisible();
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('textbox').fill('repositories');
  await dialog.getByRole('link', { name: 'Repositories', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Repositories', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('mobile navigation and accessibility in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 780 });
  await page.goto('/');
  await expect(page.getByRole("heading", { level: 1, name: "Your Entire Developer Workspace." })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Toggle navigation' }).click();
  await page.getByRole('navigation', { name: 'Workspace' }).getByRole('link', { name: 'Settings' }).click();
  await expect(page.getByRole('heading', { name: 'Settings', exact: true })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Workspace' })).toBeHidden();
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('unauthenticated API requests and cross-origin sign-out are rejected', async ({ request }) => {
  expect((await request.get('/api/v1/health')).status()).toBe(200);
  expect((await request.get('/api/v1/repositories')).status()).toBe(401);
  expect((await request.post('/api/auth/logout', { headers: { Origin: 'https://example.test' } })).status()).toBe(403);
  expect((await request.get('/api/auth/login')).status()).toBe(503);
});
