import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/logger';
import { WaitHelpers } from '../utils/waitHelpers';
import { ScreenshotHelper } from '../utils/screenshotHelper';
import { UrlManager } from '../config/urlManager';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  abstract getPageUrl(): string;

  async navigate(): Promise<void> {
    const url = this.getPageUrl();
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    await this.waitForPageReady();
  }

  async waitForPageReady(): Promise<void> {
    await WaitHelpers.waitForDomContentLoaded(this.page);
    await this.page.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async refresh(): Promise<void> {
    Logger.info('Refreshing page');
    await this.page.reload({ waitUntil: 'networkidle' });
    await this.waitForPageReady();
  }

  async takeScreenshot(name: string): Promise<string> {
    return await ScreenshotHelper.captureScreenshot(this.page, name);
  }

  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async hover(locator: Locator): Promise<void> {
    await WaitHelpers.waitForElementVisible(locator);
    await locator.hover();
  }

  async doubleClick(locator: Locator): Promise<void> {
    await WaitHelpers.waitForElementVisible(locator);
    await locator.dblclick();
  }

  async pressEnter(): Promise<void> {
    await this.page.keyboard.press('Enter');
  }

  async pressEscape(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }

  async pressTab(): Promise<void> {
    await this.page.keyboard.press('Tab');
  }

  async acceptAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
  }

  async dismissAlert(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.dismiss());
  }

  async getAlertText(): Promise<string> {
    return new Promise((resolve) => {
      this.page.once('dialog', (dialog) => {
        resolve(dialog.message());
        dialog.accept();
      });
    });
  }

  async switchToFrame(frameLocator: string): Promise<void> {
    const frame = this.page.frameLocator(frameLocator);
    expect(frame).toBeDefined();
  }

  async switchToDefaultContent(): Promise<void> {
    // Playwright operates on the main frame by default
  }

  async waitForTimeout(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  async executeJavaScript<T>(script: string): Promise<T> {
    return await this.page.evaluate<T>(script);
  }
}
