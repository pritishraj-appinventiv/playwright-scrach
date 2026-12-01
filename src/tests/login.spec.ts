import {test, expect} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test('Login test', async ({page}) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(process.env.WEBPAGE_USERNAME ?? "standard_user", process.env.WEBPAGE_PASSWORD ?? "secret_sauce");

    await expect(page.locator('.title')).toHaveText('Products');
});