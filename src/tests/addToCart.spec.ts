import {test, expect} from '@playwright/test';
import { LoginModule } from '../modules/LoginModule';
import { CartModule } from '../modules/CartModule';
import { InventoryPage } from '../pages/InventoryPage';


test.beforeEach(async ({page}) => {
    const inventoryPage = await new LoginModule(page).loginAsStandardUser();
    expect(await inventoryPage.getInventoryPageTitle()).toBe('Products');
});

test('Add to cart test', async ({page}) => {
    const productNameToBuy = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];
    await new CartModule(page).addProductsToCart(productNameToBuy);
    expect(await new InventoryPage(page).verifyCartBadgeCount(productNameToBuy.length)).toBe(true);
});