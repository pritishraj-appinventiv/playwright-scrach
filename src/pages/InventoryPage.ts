import {Locator, Page} from '@playwright/test';


export class InventoryPage {

    private readonly page: Page;
    private readonly inventoryPageTitle: Locator;
    private readonly inventoryItems: Locator;
    private readonly addToCartButtons: Locator;
    private readonly cartBadge: Locator;
    private readonly title: Locator;
    private readonly sortDropdown: Locator;
    private readonly productPrices: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryPageTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.addToCartButtons = page.locator('.btn_inventory');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.title = page.locator('.title');
        this.sortDropdown = page.locator('.product_sort_container');
        this.productPrices = page.locator('.inventory_item_price');
    }

    async addProductToCart(productName: string) {
        const productLocator = this.inventoryItems.filter({hasText: productName});
        const addToCartButton = productLocator.locator('button');
        await addToCartButton.click();
    }

    async removeProductFromCart(productName: string) {
        const productLocator = this.inventoryItems.filter({hasText: productName});
        const removeButton = productLocator.getByRole('button', {name: 'Remove'});
        await removeButton.click();
    }

    async verifyCartBadgeCount(expectedCount: number) {
        return await this.cartBadge.textContent() === expectedCount.toString();
    }

    async getInventoryPageTitle() {
        return await this.inventoryPageTitle.textContent();
    }

    async getProductCount() {
        return await this.inventoryItems.count();
    }

    async sortBy(option: string) {
        await this.sortDropdown.selectOption(option);
    }

    // Turns ["$7.99", "$9.99"] into [7.99, 9.99]
    async getAllPrices() {
        const priceTexts = await this.productPrices.allTextContents();
        return priceTexts.map(price => Number(price.replace('$', '')));
    }

}
    