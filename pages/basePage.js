class BasePage {
    constructor(page) {
      this.page = page;
    }
  
    async navigate(url) {
      await this.page.goto(url);
    }
  
    async click(selector) {
      await this.page.click(selector);
    }
  
    async fill(selector, text) {
      await this.page.fill(selector, text);
    }
  
    async getText(selector) {
      return await this.page.textContent(selector);
    }
  
    async waitForSelector(selector, options = {}) {
      await this.page.waitForSelector(selector, options);
    }
  
    async waitForLoadState(state = 'networkidle') {
      await this.page.waitForLoadState(state);
    }
  
    async screenshot(name) {
      await this.page.screenshot({ path: `screenshots/${name}.png` });
    }
  }
  
  export default BasePage;