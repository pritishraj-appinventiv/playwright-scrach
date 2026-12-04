import { test, expect } from '../fixtures/fixtures';

test.beforeEach(async ({ loginModule, inventoryPage }) => {
    await loginModule.loginAsStandardUser();
    expect(await inventoryPage.getInventoryPageTitle()).toBe('Products');
});

test('Inventory page shows 6 products', async ({ inventoryPage }) => {
    expect(await inventoryPage.getProductCount()).toBe(6);
});

test('Sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getAllPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
});

test('Sort products by price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');

    const prices = await inventoryPage.getAllPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(sortedPrices);
});
