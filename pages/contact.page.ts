import { type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ContactPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async submit(name: string, email: string, subject: string, message: string): Promise<void> {
    await this.page.locator('[data-qa="name"]').fill(name);
    await this.page.locator('[data-qa="email"]').fill(email);
    await this.page.locator('[data-qa="subject"]').fill(subject);
    await this.page.locator('[data-qa="message"]').fill(message);
    await this.page.locator('[data-qa="submit-button"]').click();
  }

  get successMessage() {
    return this.page.locator('.status.alert.alert-success');
  }
}
