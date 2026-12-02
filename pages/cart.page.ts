import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get rows(): Locator {
    return this.page.locator('#cart_info_table tbody tr');
  }

  rowForProduct(name: string): Locator {
    return this.rows.filter({ hasText: name });
  }

  async removeProduct(name: string): Promise<void> {
    await this.rowForProduct(name).locator('.cart_quantity_delete').click();
  }

  get proceedToCheckout(): Locator {
    return this.page.getByText('Proceed To Checkout', { exact: true });
  }

  async checkout(): Promise<void> {
    await this.proceedToCheckout.click();
  }
}
