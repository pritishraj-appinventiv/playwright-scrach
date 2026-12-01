import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';


test.beforeEach(async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
        process.env.WEBPAGE_USERNAME || "standard_user",
        process.env.WEBPAGE_PASSWORD || "secret_sauce"
    );
    const inventoryPage = new InventoryPage(page);
    expect(await inventoryPage.getInventoryPageTitle()).toBe('Products');
});

test('Add to cart test', async ({page}) => {
    const productNameToBuy = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];
    const inventoryPage = new InventoryPage(page);
    for (const productName of productNameToBuy) {
        await inventoryPage.addProductToCart(productName);
    }
    
    const expectedCartCount = productNameToBuy.length;
    const actualCartCount = await inventoryPage.verifyCartBadgeCount(expectedCartCount);
    expect(actualCartCount).toBe(true);
});