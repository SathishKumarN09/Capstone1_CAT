import checkoutData from '../testdata/checkout-data.json';
import { test, expect } from '../fixtures/test.fixture';

test('completes checkout and validates order placement', async ({
  homePage,
  authPage,
  userData,
  productsPage,
  cartPage,
  checkoutPage,
  page,
}) => {
  await homePage.open();
  await homePage.openLogin();
  await authPage.startSignup(userData.name, userData.email);
  await authPage.completeRegistration(userData);
  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(homePage.loggedInAs).toBeVisible();

  await homePage.openProducts();
  await productsPage.search(checkoutData.productSearch);
  await productsPage.addProductToCart(checkoutData.productSearch);
  await productsPage.viewCartFromModal();

  await cartPage.checkout();
  await expect(page.getByRole('heading', { name: 'Address Details' })).toBeVisible();
  await checkoutPage.fillComment(checkoutData.comment);
  await checkoutPage.placeOrder();
  await checkoutPage.pay(checkoutData.payment);

  await expect(page.getByText('Order Placed!', { exact: true })).toBeVisible();
  await expect(page.getByText('Congratulations! Your order has been confirmed!', { exact: true })).toBeVisible();

  await homePage.deleteAccountLink.click();
  await expect(page.getByText('Account Deleted!', { exact: true })).toBeVisible();
});
