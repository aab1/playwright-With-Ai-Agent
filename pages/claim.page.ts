import { Page } from '@playwright/test';

export class ClaimPage {
  constructor(private readonly page: Page) {}

  get navigationLink() {
    return this.page.getByRole('link', { name: 'Claim', exact: true });
  }

  get heading() {
    return this.page.getByRole('heading', { name: 'Claim', exact: true });
  }

  async openFromNavigation(): Promise<void> {
    await this.navigationLink.click();
  }
}