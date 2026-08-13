import { test, expect } from '../fixtures/pages.fixture';

test.describe('Product Sorting', () => {
  test.beforeEach(async ({ loggedInAsStandardUser }) => {
    // loggedInAsStandardUser fixture navigates to and authenticates against the products page
  });

  test('defaults to Name (A to Z) on page load', async ({ inventoryPage }) => {
    const names = await inventoryPage.getItemNamesInOrder();
    const expectedOrder = [...names].sort((a, b) => a.localeCompare(b));

    expect(names).toEqual(expectedOrder);
    await expect(inventoryPage.activeSortOption).toHaveText('Name (A to Z)');
  });

  test('sorts products by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.getItemNamesInOrder();
    const expectedOrder = [...names].sort((a, b) => b.localeCompare(a));

    expect(names).toEqual(expectedOrder);
    await expect(inventoryPage.activeSortOption).toHaveText('Name (Z to A)');
  });

  test('sorts products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getItemPricesInOrder();
    const expectedOrder = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(expectedOrder);
    await expect(inventoryPage.activeSortOption).toHaveText('Price (low to high)');
  });

  test('sorts products by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');

    const prices = await inventoryPage.getItemPricesInOrder();
    const expectedOrder = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(expectedOrder);
    await expect(inventoryPage.activeSortOption).toHaveText('Price (high to low)');
  });

  test('switching between sort options never changes the total product count', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);

    await inventoryPage.sortBy('za');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);

    await inventoryPage.sortBy('az');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });
});
