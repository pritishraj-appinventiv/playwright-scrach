import {Page} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

export class LoginModule {
    private loginPage: LoginPage;
    private inventoryPage: InventoryPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.inventoryPage = new InventoryPage(page);
  }

  async loginAsStandardUser() {
    await this.loginPage.navigate();
    await this.loginPage.login(
      process.env.WEBPAGE_USERNAME || "standard_user",
      process.env.WEBPAGE_PASSWORD || "secret_sauce"
    );
    return this.inventoryPage;
  }
}