import { test, expect } from '../../fixtures/customFixtures';
import loginData from '../../test-data/loginData.json';

test.describe('[Regression] Login Functionality', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.verifyLoginPageLoaded();
  });

  test('should successfully login with valid credentials', async ({ loginPage, dashboardPage }) => {
    const { username, password, expectedMessage } = loginData.validLogin;

    await test.step('Perform login with valid credentials', async () => {
      await loginPage.login(username, password);
    });

    await test.step('Verify dashboard is displayed after login', async () => {
      await dashboardPage.verifyDashboardLoaded();
      const title = await dashboardPage.getPageTitleText();
      expect(title).toContain(expectedMessage);
    });
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    const { username, password, expectedError } = loginData.invalidLogin;

    await test.step('Attempt login with invalid credentials', async () => {
      await loginPage.login(username, password);
    });

    await test.step('Verify error message is displayed', async () => {
      await loginPage.verifyErrorMessage(expectedError);
    });
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    const { username, password, expectedError } = loginData.lockedOutUser;

    await test.step('Attempt login with locked out user', async () => {
      await loginPage.login(username, password);
    });

    await test.step('Verify lockout error message', async () => {
      await loginPage.verifyErrorMessage(expectedError);
    });
  });

  test('should logout successfully', async ({ loginPage, dashboardPage }) => {
    const { username, password } = loginData.validLogin;

    await test.step('Login with valid credentials', async () => {
      await loginPage.login(username, password);
      await dashboardPage.verifyDashboardLoaded();
    });

    await test.step('Logout from the application', async () => {
      await dashboardPage.logout();
    });

    await test.step('Verify redirect to login page after logout', async () => {
      await loginPage.verifyLoginPageLoaded();
    });
  });

  test('should not allow login with empty fields', async ({ loginPage }) => {
    await test.step('Click login without entering credentials', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify required field error', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
    });
  });

  test('should login with performance glitch user', async ({ loginPage, dashboardPage }) => {
    const { username, password } = loginData.performanceGlitchUser;

    await test.step('Login with performance glitch user', async () => {
      await loginPage.login(username, password);
    });

    await test.step('Verify successful login despite performance issues', async () => {
      await dashboardPage.verifyDashboardLoaded();
    });
  });
});
