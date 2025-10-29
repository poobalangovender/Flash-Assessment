export class ComputersPage {
  constructor(page) {
    this.page = page;
    this.sortDropdown = page.getByLabel('Select product sort order');
  }

  async sortProducts(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  async addDesktopToCart(index, config = {}) {
    if (config.ram) {
      await this.page.waitForTimeout(1500);
      await this.page.locator('#product_attribute_2').selectOption(config.ram);
      await this.page.waitForTimeout(1500);
    }
    if (config.hdd) {
      await this.page.waitForTimeout(1500);  
      await this.page.getByText(config.hdd).click();
      await this.page.waitForTimeout(1500);
    }

    const addToCartBtn = this.page.locator('[id^="add-to-cart-button-"]');
    if (await addToCartBtn.isVisible()) {
      await addToCartBtn.click();
      await this.page.waitForTimeout(2000)
    }
  }

  async navigateBackToDesktops() {
    await this.page.getByRole('link', { name: 'Desktops' }).click();
  }
}
