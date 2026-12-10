import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('TC-LOGIN-001: log in with valid credentials', async ({ page }) => {
  const username = process.env.ORANGEHRM_USERNAME;
  const password = process.env.ORANGEHRM_PASSWORD;

  if (!username || !password) {
    throw new Error('Set ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD to run TC-LOGIN-001.');
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('TC-LOGIN-002: password is masked while entering it', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.passwordInput.fill('test-password');

  await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
});
