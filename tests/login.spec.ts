import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

function getValidCredentials(): { username: string; password: string } {
  const username = process.env.ORANGEHRM_USERNAME;
  const password = process.env.ORANGEHRM_PASSWORD;

  if (Boolean(username) !== Boolean(password)) {
    throw new Error('Set both ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD, or leave both unset.');
  }

  return username && password
    ? { username, password }
    : { username: 'Admin', password: 'admin123' };
}

test('TC-LOGIN-003: reject an invalid username with a valid password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const { password } = getValidCredentials();

  await loginPage.goto();
  await loginPage.login(`invalid-user-${Date.now()}`, password);

  await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login(?:[/?#].*)?$/);
});

test('TC-LOGIN-004: reject a valid username with an invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const { username } = getValidCredentials();

  await loginPage.goto();
  await loginPage.login(username, `invalid-password-${Date.now()}`);

  await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login(?:[/?#].*)?$/);
});

test('TC-LOGIN-005: reject an invalid username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(`invalid-user-${Date.now()}`, `invalid-password-${Date.now()}`);

  await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login(?:[/?#].*)?$/);
});

test('TC-LOGIN-006: require both fields', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.submitLogin();

  await expect(loginPage.requiredValidationMessage).toHaveCount(2);
  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login(?:[/?#].*)?$/);
});

test('TC-LOGIN-007: require a username', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.passwordInput.fill('irrelevant-password');
  await loginPage.submitLogin();

  await expect(loginPage.requiredValidationMessage).toHaveCount(1);
  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login(?:[/?#].*)?$/);
});

test('TC-LOGIN-008: require a password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.usernameInput.fill('irrelevant-user');
  await loginPage.submitLogin();

  await expect(loginPage.requiredValidationMessage).toHaveCount(1);
  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login(?:[/?#].*)?$/);
});