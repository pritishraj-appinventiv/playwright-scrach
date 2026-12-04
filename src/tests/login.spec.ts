import { test, expect } from '../fixtures/fixtures';

test('Login test', async ({ loginModule, inventoryPage }) => {
    await loginModule.loginAsStandardUser();

    expect(await inventoryPage.getInventoryPageTitle()).toBe('Products');
});

test('Login with wrong password shows error', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'wrong_password');

    expect(await loginPage.getErrorMessage()).toContain('Username and password do not match');
});

test('Locked out user cannot login', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('locked_out_user', 'secret_sauce');

    expect(await loginPage.getErrorMessage()).toContain('Sorry, this user has been locked out');
});

test('Login with empty username shows error', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('', 'secret_sauce');

    expect(await loginPage.getErrorMessage()).toContain('Username is required');
});

test('Login with empty password shows error', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', '');

    expect(await loginPage.getErrorMessage()).toContain('Password is required');
});
