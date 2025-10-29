import { expect } from '@playwright/test';

export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.getByRole('link', { name: /Shopping cart/i });
    this.termsCheckbox = page.getByRole('checkbox', { name: /I agree with the terms/i });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async openCart() {
    await this.cartLink.click();
  }

  async verifyTotal(expectedTotal) {
    await expect(
      this.page.getByRole('row', { name: new RegExp(`Total: ${expectedTotal}`, 'i'), exact: true })
    ).toBeVisible();
  }

  async removeItem(itemName) {
    await this.page
      .getByRole('row', { name: new RegExp(itemName, 'i') })
      .getByRole('button')
      .click();
  }

  async agreeToTerms() {
    await this.termsCheckbox.check();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
