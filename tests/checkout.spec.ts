import { test, expect } from '../fixtures/customFixtures';
import loginData from '../test-data/loginData.json';
import productData from '../test-data/productData.json';
import userData from '../test-data/userData.json';

test.describe('End-to-End Checkout Flow', () => {
  const productName = productData.products[0].name;
  const { firstName, lastName } = userData.regularUser;
  const { zipCode } = userData.address;
  const { completeHeader, completeText } = productData.checkoutMessages;

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.verifyLoginPageLoaded();
  });

  test('should complete end-to-end purchase flow', async ({ loginPage, dashboardPage, checkoutPage }) => {
    const { username, password } = loginData.validLogin;

    await test.step('Login with valid credentials', async () => {
      await loginPage.login(username, password);
      await dashboardPage.verifyDashboardLoaded();
    });

    await test.step('Add product to cart', async () => {
      await dashboardPage.addProductToCart(productName);
    });

    await test.step('Open shopping cart', async () => {
      await dashboardPage.openShoppingCart();
      await checkoutPage.verifyCartHasItems(1);
      await checkoutPage.verifyProductInCart(productName);
    });

    await test.step('Proceed to checkout', async () => {
      await checkoutPage.clickCheckout();
      await checkoutPage.verifyCheckoutPageLoaded();
    });

    await test.step('Fill checkout information', async () => {
      await checkoutPage.fillCheckoutInformation(firstName, lastName, zipCode);
    });

    await test.step('Continue to overview', async () => {
      await checkoutPage.clickContinue();
      await checkoutPage.verifyCheckoutOverview();
    });

    await test.step('Complete order', async () => {
      await checkoutPage.clickFinish();
      await checkoutPage.verifyOrderComplete();
    });

    await test.step('Verify order confirmation', async () => {
      const headerText = await checkoutPage.getCompleteHeaderText();
      expect(headerText).toBe(completeHeader);

      const text = await checkoutPage.getCompleteText();
      expect(text).toContain(completeText);
    });
  });
});
