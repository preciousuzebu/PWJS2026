import { test, expect } from '../fixtures/pages.fixture';
import { CHECKOUT_INFO } from '../test-data/users';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedInAsStandardUser, inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();
  });

  test('completes checkout end-to-end with valid information', async ({
    page,
    cartPage,
    checkoutStepOnePage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    await checkoutStepOnePage.fillInformation(CHECKOUT_INFO.firstName, CHECKOUT_INFO.lastName, CHECKOUT_INFO.postalCode);
    await checkoutStepOnePage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.cartItems).toHaveCount(2);

    const subtotal = await checkoutOverviewPage.getSubtotal();
    const tax = await checkoutOverviewPage.getTax();
    const total = await checkoutOverviewPage.getTotal();
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutOverviewPage.finish();

    await expect(page).toHaveURL(/checkout-complete\.html$/);
    await expect(checkoutCompletePage.completeHeader).toBeVisible();
    await expect(checkoutCompletePage.completeText).toHaveText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
    );
    await expect(checkoutCompletePage.cartBadge).toHaveCount(0);
  });

  test('missing first name blocks checkout with a validation error', async ({ cartPage, checkoutStepOnePage }) => {
    await cartPage.checkout();

    await checkoutStepOnePage.fillInformation('', CHECKOUT_INFO.lastName, CHECKOUT_INFO.postalCode);
    await checkoutStepOnePage.continueToOverview();

    await expect(checkoutStepOnePage.errorMessage).toHaveText('Error: First Name is required');
  });

  test('missing last name blocks checkout with a validation error', async ({ cartPage, checkoutStepOnePage }) => {
    await cartPage.checkout();

    await checkoutStepOnePage.fillInformation(CHECKOUT_INFO.firstName, '', CHECKOUT_INFO.postalCode);
    await checkoutStepOnePage.continueToOverview();

    await expect(checkoutStepOnePage.errorMessage).toHaveText('Error: Last Name is required');
  });

  test('missing postal code blocks checkout with a validation error', async ({ cartPage, checkoutStepOnePage }) => {
    await cartPage.checkout();

    await checkoutStepOnePage.fillInformation(CHECKOUT_INFO.firstName, CHECKOUT_INFO.lastName, '');
    await checkoutStepOnePage.continueToOverview();

    await expect(checkoutStepOnePage.errorMessage).toHaveText('Error: Postal Code is required');
  });

  test('cancelling from the information step returns to the cart with items intact', async ({
    page,
    cartPage,
    checkoutStepOnePage,
  }) => {
    await cartPage.checkout();

    await checkoutStepOnePage.cancelButton.click();

    await expect(page).toHaveURL(/cart\.html$/);
    await expect(cartPage.cartItems).toHaveCount(2);
  });

  test('cancelling from the order overview returns to the products page', async ({
    page,
    cartPage,
    checkoutStepOnePage,
    checkoutOverviewPage,
  }) => {
    await cartPage.checkout();
    await checkoutStepOnePage.fillInformation(CHECKOUT_INFO.firstName, CHECKOUT_INFO.lastName, CHECKOUT_INFO.postalCode);
    await checkoutStepOnePage.continueToOverview();

    await checkoutOverviewPage.cancelButton.click();

    await expect(page).toHaveURL(/inventory\.html$/);
  });
});
