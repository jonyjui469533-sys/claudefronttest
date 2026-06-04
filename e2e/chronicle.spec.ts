import { expect, test } from '@playwright/test';

test('historical chronicle supports full reading flow and return to top', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: /народная воля → ленин → сталин/i }),
  ).toBeVisible();
  await expect(page.getByRole('navigation', { name: /хронология эпох/i })).toBeVisible();

  await page.getByRole('link', { name: /начать хронику/i }).click();
  await expect(page.getByRole('heading', { name: /линия перехода/i })).toBeVisible();

  await page.getByRole('link', { name: /сталин/i }).click();
  await expect(page.getByRole('heading', { name: /^сталин$/i })).toBeVisible();

  await page.getByRole('link', { name: /вернуться к началу/i }).click();
  await expect(
    page.getByRole('heading', { name: /народная воля → ленин → сталин/i }),
  ).toBeVisible();
});
