import {Page} from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';

export class CartModule {
    private inventoryPage: InventoryPage;

    constructor(page: Page) {
        this.inventoryPage = new InventoryPage(page);
    }

    async addProductsToCart(productNames: string[]) {
        for (const productName of productNames) {
            await this.inventoryPage.addProductToCart(productName);
        }
    }
}