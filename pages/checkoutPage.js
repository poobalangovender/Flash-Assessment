import { expect } from '@playwright/test';

export class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.countryDropdown = page.getByLabel('Country:');
    this.cityInput = page.getByRole('textbox', { name: 'City:' });
    this.addressInput = page.getByRole('textbox', { name: 'Address 1:' });
    this.postalCodeInput = page.getByRole('textbox', { name: 'Zip / postal code:' });
    this.phoneInput = page.getByRole('textbox', { name: 'Phone number:' });
    this.continueButtons = page.getByRole('button', { name: 'Continue' });
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    this.orderSuccessText = page.getByText('Your order has been');
  }

  async fillShippingDetails({ country, city, address, postalCode, phone }) {
    await this.countryDropdown.selectOption(country);
    await this.cityInput.fill(city);
    await this.addressInput.fill(address);
    await this.postalCodeInput.fill(postalCode);
    await this.phoneInput.fill(phone);
  }

  async completeCheckout() {
    const continueButtons = await this.page.locator('button:has-text("Continue")').all();
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.getByRole('button', { name: 'Continue' }).click();

    await this.confirmButton.click();
  }

  async verifyOrderSuccess() {
    await expect(this.orderSuccessText).toBeVisible({ timeout: 5000 });
  }
}
