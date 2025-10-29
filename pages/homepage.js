export class HomePage {
  constructor(page) {
    this.page = page;
    this.computersLink = page.getByRole('link', { name: 'Computers' });
    this.desktopsLink = page.getByRole('link', { name: 'Desktops' });
  }

  async goto() {
    await this.page.goto('https://demo.nopcommerce.com/');
  }

  async navigateToDesktops() {
    await this.computersLink.click();
    await this.desktopsLink.first().click();
  }
}
