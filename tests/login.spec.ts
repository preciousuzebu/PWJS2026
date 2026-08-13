import { test, expect } from '../fixtures/pages.fixture';
import { USERS } from '../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test.describe('Valid Login', () => {
    test('standard user logs in and lands on the products page', async ({ page, loginPage, inventoryPage }) => {
      await loginPage.login(USERS.standard.username, USERS.standard.password);

      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(inventoryPage.pageTitle).toHaveText('Products');
      await expect(inventoryPage.inventoryItems).toHaveCount(6);
      await expect(loginPage.errorMessage).toHaveCount(0);
    });
  });

  test.describe('Invalid Login', () => {
    test('wrong password shows a mismatch error and stays on the login page', async ({ page, loginPage }) => {
      await loginPage.login(USERS.standard.username, 'wrong_password');

      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
      );
      await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('unknown username shows a mismatch error', async ({ page, loginPage }) => {
      await loginPage.login('nonexistent_user', USERS.standard.password);

      await expect(loginPage.errorMessage).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
      );
      await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('locked out user is blocked with a specific error', async ({ page, loginPage }) => {
      await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

      await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
      await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('empty username and password shows a required-field error', async ({ loginPage }) => {
      await loginPage.loginButton.click();

      await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
    });

    test('missing password shows a required-field error', async ({ loginPage }) => {
      await loginPage.usernameInput.fill(USERS.standard.username);
      await loginPage.loginButton.click();

      await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
    });

    test('error banner can be dismissed via the close button', async ({ loginPage }) => {
      await loginPage.loginButton.click();
      await expect(loginPage.errorMessage).toBeVisible();

      await loginPage.errorCloseButton.click();

      await expect(loginPage.errorMessage).toBeHidden();
    });
  });
});
