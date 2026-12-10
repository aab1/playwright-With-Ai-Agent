import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get passwordInput() {
    return this.page.locator('input[name="password"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Username' }).fill(username);
    await this.passwordInput.fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}
