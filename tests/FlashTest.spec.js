/* // tests/register.spec.js
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { RegisterPage } from '../pages/registerPage.js';
import { HomePage } from '../pages/homepage.js';
import { ComputersPage } from '../pages/ComputersPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

test('User can complete Order successfully', async ({ page }) => {
  // Create instance of RegisterPage
  const registerPage = new RegisterPage(page);
  const homepage = new HomePage(page);
  const computerspage = new ComputersPage(page);
  const cartpage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Generate fake user data
  const userData = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    company: faker.company.name(),
    password: faker.internet.password({ length: 10, memorable: true }),
  };

  // Navigate to site and perform registration
  await registerPage.goto();
  await registerPage.registerUser(userData);

  // Assertion: confirm successful registration
  //await expect(page.getByRole('link', { name: 'Continue' })).toBeVisible();

  await page.getByRole('link', { name: 'Computers' }).click();
  await page.getByRole('link', { name: 'Desktops' }).first().click();

  await computerspage.sortProducts('5'); // Price: High to Low, etc.
  await page.waitForTimeout(3000)
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.waitForTimeout(3000)
  await computerspage.addDesktopToCart(0, { ram: '3', hdd: '320 GB' });

  // Add two more desktops
  await computerspage.navigateBackToDesktops();
  await page.getByRole('link', { name: 'Desktops' }).click();
  await page.waitForTimeout(2000);
  await computerspage.sortProducts('5');
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
  await page.waitForTimeout(2500);
  await page.getByRole('button', { name: 'Add to cart' }).nth(2).click();
  //await computerspage.addDesktopToCart(1);
  await page.waitForTimeout(2000);

  await page.getByRole('link', { name: 'Shopping cart (3)' }).click();

  // Remove one item and verify new total
  await cartpage.removeItem('LE_IC_600 Picture of Lenovo');
  //await cartpage.verifyTotal('$2,574.00');

  // Checkout
  await cartpage.agreeToTerms();
  await cartpage.checkout();

  const shippingDetails = {
    country: '3', // e.g., USA (depends on dropdown value)
    city: 'Cape Town',
    address: '123 Main Road',
    postalCode: '7441',
    phone: '0821234567'
  };

  // Complete checkout flow
  await checkoutPage.fillShippingDetails(shippingDetails);
  
  await checkoutPage.completeCheckout();

  // Assert order confirmation
  await checkoutPage.verifyOrderSuccess();

  await page.waitForTimeout(15000);
});
 */