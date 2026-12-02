import { test, expect } from '../fixtures/test.fixture';

test('registers, logs out, logs back in, and deletes the account', async ({
  homePage,
  authPage,
  userData,
  page,
}) => {
  await homePage.open();
  await homePage.openLogin();
  await authPage.startSignup(userData.name, userData.email);
  await authPage.completeRegistration(userData);

  await expect(page.getByText('Account Created!', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(homePage.loggedInAs).toBeVisible();

  await homePage.logoutLink.click();
  await authPage.login(userData.email, userData.password);
  await expect(homePage.loggedInAs).toBeVisible();

  await homePage.deleteAccountLink.click();
  await expect(page.getByText('Account Deleted!', { exact: true })).toBeVisible();
});
