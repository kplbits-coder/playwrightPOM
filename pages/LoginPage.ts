import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/logger';
import { WaitHelpers } from '../utils/waitHelpers';
import { CommonAssertions } from '../utils/commonAssertions';
import { UrlManager } from '../config/urlManager';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly logo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
    this.logo = page.locator('.login_logo');
  }

  getPageUrl(): string {
    return UrlManager.getUrl('LOGIN');
  }

  async isLoginPageDisplayed(): Promise<boolean> {
    return await this.logo.isVisible();
  }

  async enterUsername(username: string): Promise<void> {
    Logger.info(`Entering username: ${username}`);
    await WaitHelpers.waitAndFill(this.usernameInput, username);
  }

  async enterPassword(password: string): Promise<void> {
    Logger.info('Entering password');
    await WaitHelpers.waitAndFill(this.passwordInput, password);
  }

  async clickLoginButton(): Promise<void> {
    Logger.info('Clicking login button');
    await WaitHelpers.waitAndClick(this.loginButton);
    await this.waitForPageReady();
  }

  async login(username: string, password: string): Promise<void> {
    Logger.step(`Login with username: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getErrorMessage(): Promise<string> {
    await WaitHelpers.waitForElementVisible(this.errorMessage);
    return await this.errorMessage.textContent() ?? '';
  }

  async verifyErrorMessage(expectedError: string): Promise<void> {
    Logger.info(`Verifying error message: ${expectedError}`);
    await CommonAssertions.assertElementText(this.errorMessage, expectedError, 'Error message');
  }

  async verifyLoginPageLoaded(): Promise<void> {
    Logger.info('Verifying login page is loaded');
    await CommonAssertions.assertPageUrl(this.page, /saucedemo\.com\/?$/);
    await CommonAssertions.assertElementVisible(this.logo, 'Login logo');
  }
}
