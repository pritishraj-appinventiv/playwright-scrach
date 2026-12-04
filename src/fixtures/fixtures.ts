import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginModule } from '../modules/LoginModule';
import { CartModule } from '../modules/CartModule';

// List of everything our tests can ask for
type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    loginModule: LoginModule;
    cartModule: CartModule;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },

    loginModule: async ({ page }, use) => {
        await use(new LoginModule(page));
    },

    cartModule: async ({ page }, use) => {
        await use(new CartModule(page));
    },
});

export { expect } from '@playwright/test';
