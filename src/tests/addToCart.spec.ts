import { test, expect } from '../fixtures/fixtures';

test.beforeEach(async ({ loginModule, inventoryPage }) => {
    await loginModule.loginAsStandardUser();
    expect(await inventoryPage.getInventoryPageTitle()).toBe('Products');
});

test('Add to cart test', async ({ cartModule, inventoryPage }) => {
    const productNameToBuy = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];

    await cartModule.addProductsToCart(productNameToBuy);

    expect(await inventoryPage.verifyCartBadgeCount(productNameToBuy.length)).toBe(true);
});

test('Remove product from cart', async ({ cartModule, inventoryPage }) => {
    await cartModule.addProductsToCart(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);

    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');

    expect(await inventoryPage.verifyCartBadgeCount(1)).toBe(true);
});
