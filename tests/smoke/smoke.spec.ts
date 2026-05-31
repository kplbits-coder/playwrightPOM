import { test, expect } from '../../fixtures/customFixtures';
import loginData from '../../test-data/loginData.json';
import productData from '../../test-data/productData.json';

test.describe('Smoke Test - Core User Flow', () => {
  test('should complete login → add to cart → logout flow', async ({ loginPage, dashboardPage, page }) => {
    await test.step('Login with valid credentials', async () => {
      await loginPage.navigate();
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.validLogin.username, loginData.validLogin.password);
      await dashboardPage.verifyDashboardLoaded();
    });

    await test.step('Add product to shopping cart', async () => {
      const productName = productData.products[0].name;
      await dashboardPage.addProductToCart(productName);
      await dashboardPage.openShoppingCart();
      await expect(page.locator('.cart_item')).toBeVisible();
    });

    await test.step('Logout from the application', async () => {
      await dashboardPage.logout();
      await loginPage.verifyLoginPageLoaded();
    });
  });
});
