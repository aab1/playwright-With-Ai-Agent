import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get usernameInput() {
    return this.page.getByPlaceholder('Username');
  }

  get passwordInput() {
    return this.page.getByPlaceholder('Password');
  }

  get invalidCredentialsMessage() {
    return this.page.getByText('Invalid credentials', { exact: true });
  }

  get requiredValidationMessage() {
    return this.page.getByText('Required', { exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitLogin();
  }

  async submitLogin(): Promise<void> {
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }
}