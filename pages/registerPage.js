// pages/registerPage.js
import { expect } from '@playwright/test';

export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://demo.nopcommerce.com/';
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.genderMale = page.getByRole('radio', { name: 'Male', exact: true });
    this.firstName = page.getByRole('textbox', { name: 'First name:' });
    this.lastName = page.getByRole('textbox', { name: 'Last name:' });
    this.email = page.getByRole('textbox', { name: 'Email:' });
    this.company = page.getByRole('textbox', { name: 'Company name:' });
    this.password = page.getByRole('textbox', { name: 'Password:', exact: true });
    this.confirmPassword = page.getByRole('textbox', { name: 'Confirm password:' });
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.continueButton = page.getByRole('link', { name: 'Continue' });
  }

  async goto() {
    await this.page.goto(this.url);
    await this.registerLink.click();
  }

  async registerUser(userData) {
    await this.genderMale.check();
    await this.firstName.fill(userData.firstName);
    await this.lastName.fill(userData.lastName);
    await this.email.fill(userData.email);
    await this.company.fill(userData.company);
    await this.password.fill(userData.password);
    await this.confirmPassword.fill(userData.password);
    await this.registerButton.click();
    await expect(this.page.getByRole('link', { name: 'Continue' })).toBeVisible();
    await expect(this.page.getByText('Your registration completed')).toBeVisible();
    await this.continueButton.click();
  }
}
