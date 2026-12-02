import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get loginLink(): Locator {
    return this.page.getByRole('link', { name: 'Signup / Login' });
  }

  get productsLink(): Locator {
    return this.page.getByRole('link', { name: 'Products' });
  }

  get cartLink(): Locator {
    return this.page.getByRole('link', { name: 'Cart' });
  }

  get contactUsLink(): Locator {
    return this.page.getByRole('link', { name: 'Contact us' });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openLogin(): Promise<void> {
    await this.loginLink.click();
  }

  async openProducts(): Promise<void> {
    await this.productsLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openContactUs(): Promise<void> {
    await this.contactUsLink.click();
  }

  get loggedInAs(): Locator {
    return this.page.getByText(/Logged in as/);
  }

  get logoutLink(): Locator {
    return this.page.getByRole('link', { name: 'Logout' });
  }

  get deleteAccountLink(): Locator {
    return this.page.getByRole('link', { name: 'Delete Account' });
  }
}
