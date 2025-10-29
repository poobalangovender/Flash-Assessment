import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { RegisterPage } from '../pages/registerPage.js';
import { HomePage } from '../pages/homepage.js';
import { ComputersPage } from '../pages/ComputersPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';


test.describe.serial('Complete order flow', () => {
  let userData;
  let shippingDetails;
  let registerPage, homepage, computersPage, cartPage, checkoutPage;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    registerPage = new RegisterPage(page);
    homepage = new HomePage(page);
    computersPage = new ComputersPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    userData = {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      company: faker.company.name(),
      password: faker.internet.password({ length: 10 }),
    };

    shippingDetails = {
      country: '3',
      city: 'Cape Town',
      address: '123 Main Road',
      postalCode: '7441',
      phone: '0821234567',
    };
    // Go to the site once
    await registerPage.goto();
  });

  test('2. Registration fails when required fields are empty', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await registerPage.goto();

  // Try to submit form without filling anything
  await registerPage.registerButton.click();

  //Expect validation errors
  await expect(page.getByText('First name is required.')).toBeVisible();
  await expect(page.getByText('Last name is required.')).toBeVisible();
  await expect(page.getByText('Email is required.')).toBeVisible();
});

  test('1. Register new user', async () => {
    await registerPage.registerUser(userData);
  });

  test('2. Navigate to Desktops and Display Products', async () => {
    await homepage.navigateToDesktops();
    await computersPage.sortProducts('5'); // Price: High to Low, etc.
    await computersPage.page.waitForTimeout(2000);
  });

  test('3. Add items to cart', async () => {
    await computersPage.page.getByRole('button', { name: 'Add to cart' }).first().click();
    await computersPage.page.waitForTimeout(2000);
    await computersPage.addDesktopToCart(0, { ram: '3', hdd: '320 GB' });
    await computersPage.page.waitForTimeout(2000);
    await computersPage.navigateBackToDesktops();
    await computersPage.page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
    await computersPage.page.waitForTimeout(2500);
    await computersPage.page.getByRole('button', { name: 'Add to cart' }).nth(2).click();

  });

  test('4. Review modify Checkout cart', async () => {
    await cartPage.page.getByRole('link', { name: 'Shopping cart (3)' }).click();
    await cartPage.removeItem('LE_IC_600 Picture of Lenovo');
    await cartPage.verifyTotal('$2,574.00');
    await cartPage.agreeToTerms();
    await cartPage.checkout();
  });

  test('5. Complete checkout and confirm order', async () => {
    await checkoutPage.fillShippingDetails(shippingDetails);
    await checkoutPage.completeCheckout();
    await checkoutPage.verifyOrderSuccess();
  });
});
