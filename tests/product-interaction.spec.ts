import { test, expect } from '../fixtures/pages.fixture';

test.describe('Product Interaction', () => {
  test.beforeEach(async ({ loggedInAsStandardUser }) => {
    // loggedInAsStandardUser fixture navigates to and authenticates against the products page
  });

  test('adding a product updates the cart badge and swaps the action button', async ({ page, inventoryPage }) => {
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    await inventoryPage.addToCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
    await expect(page.getByTestId('add-to-cart-sauce-labs-backpack')).toHaveCount(0);
  });

  test('adding multiple products accumulates the cart badge count', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');

    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('removing a product from the inventory page decrements the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('removing the only item in the cart hides the badge entirely', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('the cart page reflects exactly the items added from the inventory page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Onesie');

    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Onesie']);
  });

  test('removing a product directly from the cart page updates the badge', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.openCart();

    await cartPage.removeFromCart('Sauce Labs Onesie');

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack']);
    await expect(cartPage.cartBadge).toHaveText('1');
  });
});
