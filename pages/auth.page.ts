import { type Page } from '@playwright/test';
import { BasePage } from './base.page';

export interface RegistrationDetails {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export class AuthPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.page.getByRole('heading', { name: 'New User Signup!' }).waitFor();
    await this.page.locator('[data-qa="signup-name"]').fill(name);
    await this.page.locator('[data-qa="signup-email"]').fill(email);
    await this.page.locator('[data-qa="signup-button"]').click();
  }

  async completeRegistration(details: RegistrationDetails): Promise<void> {
    await this.page.getByRole('heading', { name: 'Enter Account Information' }).waitFor();
    await this.page.locator('#id_gender1').check();
    await this.page.locator('[data-qa="password"]').fill(details.password);
    await this.page.locator('[data-qa="days"]').selectOption('10');
    await this.page.locator('[data-qa="months"]').selectOption('5');
    await this.page.locator('[data-qa="years"]').selectOption('1990');
    await this.page.locator('[data-qa="first_name"]').fill(details.firstName);
    await this.page.locator('[data-qa="last_name"]').fill(details.lastName);
    await this.page.locator('[data-qa="address"]').fill(details.address);
    await this.page.locator('[data-qa="country"]').selectOption(details.country);
    await this.page.locator('[data-qa="state"]').fill(details.state);
    await this.page.locator('[data-qa="city"]').fill(details.city);
    await this.page.locator('[data-qa="zipcode"]').fill(details.zipcode);
    await this.page.locator('[data-qa="mobile_number"]').fill(details.mobileNumber);
    await this.page.locator('[data-qa="create-account"]').click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.getByRole('heading', { name: 'Login to your account' }).waitFor();
    await this.page.locator('[data-qa="login-email"]').fill(email);
    await this.page.locator('[data-qa="login-password"]').fill(password);
    await this.page.locator('[data-qa="login-button"]').click();
  }
}
