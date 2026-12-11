import { expect, test } from '@playwright/test';
import { ClaimPage } from '../pages/claim.page';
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

test('TC-CLAIM-001: navigate to Claim page after login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const claimPage = new ClaimPage(page);
  const { username, password } = getValidCredentials();

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();

  await claimPage.openFromNavigation();

  await expect(page).toHaveURL(/\/web\/index\.php\/claim\/viewAssignClaim(?:[/?#].*)?$/);
  await expect(claimPage.heading).toBeVisible();
});