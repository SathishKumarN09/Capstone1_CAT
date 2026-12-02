import { test, expect } from '../fixtures/test.fixture';

test('submits the Contact Us form and confirms success', async ({
  homePage,
  contactPage,
  page,
}) => {
  await homePage.open();
  await homePage.openContactUs();
  await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();

  page.once('dialog', (dialog) => dialog.accept());
  await contactPage.submit(
    'Capstone Tester',
    'capstone@example.com',
    'Playwright capstone inquiry',
    'Validating the contact form workflow.',
  );

  await expect(contactPage.successMessage).toContainText('Success! Your details have been submitted successfully.');
});
