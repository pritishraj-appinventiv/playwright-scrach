import {Locator, Page} from '@playwright/test';


export class InventoryPage {

    private readonly page: Page;
    private readonly inventoryPageTitle: Locator;
    private readonly inventoryItems: Locator;
    private readonly addToCartButtons: Locator;
    private readonly cartBadge: Locator;
    private readonly title: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryPageTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.addToCartButtons = page.locator('.btn_inventory');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.title = page.locator('.title');
    }

    async addProductToCart(productName: string) {
        const productLocator = this.inventoryItems.filter({hasText: productName});
        const addToCartButton = productLocator.locator('button');
        await addToCartButton.click();
    }

    async verifyCartBadgeCount(expectedCount: number) {
        return await this.cartBadge.textContent() === expectedCount.toString();
    }

    async getInventoryPageTitle() {
        return await this.inventoryPageTitle.textContent();
    }

}
    