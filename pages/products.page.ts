import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get searchInput(): Locator {
    return this.page.locator('#search_product');
  }

  get searchButton(): Locator {
    return this.page.locator('#submit_search');
  }

  get productCards(): Locator {
    return this.page.locator('.features_items .product-image-wrapper');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  productCard(name: string): Locator {
    return this.productCards.filter({ hasText: name }).first();
  }

  async addProductToCart(name: string): Promise<void> {
    const card = this.productCard(name);
    await card.locator('.add-to-cart').first().click();
  }

  async addFirstProductToCart(): Promise<void> {
    await this.productCards.first().locator('.add-to-cart').first().click();
  }

  async viewCartFromModal(): Promise<void> {
    await this.page.getByRole('link', { name: 'View Cart' }).click();
  }

  async continueShoppingFromModal(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
  }
}
