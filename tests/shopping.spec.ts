import productData from '../testdata/product-search-data.json';
import { test, expect } from '../fixtures/test.fixture';

for (const product of productData.products) {
  test(`searches for ${product.name} and adds then removes it from the cart`, async ({
    homePage,
    productsPage,
    cartPage,
    page,
  }) => {
    await homePage.open();
    await homePage.openProducts();
    await productsPage.search(product.name);

    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    await expect(productsPage.productCard(product.name)).toBeVisible();
    await productsPage.addProductToCart(product.name);
    await productsPage.viewCartFromModal();

    await expect(cartPage.rowForProduct(product.name)).toBeVisible();
    await cartPage.removeProduct(product.name);
    await expect(page.getByText('Cart is empty!', { exact: false })).toBeVisible();
  });
}
