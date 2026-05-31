import { Page, Locator, ElementHandle, expect } from '@playwright/test';
import { Logger } from './logger';

export class WaitHelpers {
  static async waitForElementVisible(
    locator: Locator,
    timeout = 30000
  ): Promise<void> {
    Logger.info(`Waiting for element to be visible: ${locator}`);
    await expect(locator).toBeVisible({ timeout });
  }

  static async waitForElementHidden(
    locator: Locator,
    timeout = 30000
  ): Promise<void> {
    Logger.info(`Waiting for element to be hidden: ${locator}`);
    await expect(locator).toBeHidden({ timeout });
  }

  static async waitForElementEnabled(
    locator: Locator,
    timeout = 30000
  ): Promise<void> {
    Logger.info(`Waiting for element to be enabled: ${locator}`);
    await expect(locator).toBeEnabled({ timeout });
  }

  static async waitForElementToHaveText(
    locator: Locator,
    text: string | RegExp,
    timeout = 30000
  ): Promise<void> {
    Logger.info(`Waiting for element to have text: ${text}`);
    await expect(locator).toHaveText(text, { timeout });
  }

  static async waitForPageUrl(
    page: Page,
    urlPattern: string | RegExp,
    timeout = 30000
  ): Promise<void> {
    Logger.info(`Waiting for URL to match: ${urlPattern}`);
    await page.waitForURL(urlPattern, { timeout });
  }

  static async waitForNetworkIdle(page: Page, timeout = 15000): Promise<void> {
    Logger.info('Waiting for network idle');
    try {
      await page.waitForLoadState('networkidle', { timeout });
    } catch {
      Logger.warn('Network idle timeout reached, continuing...');
    }
  }

  static async waitForDomContentLoaded(page: Page, timeout = 15000): Promise<void> {
    Logger.info('Waiting for DOM content loaded');
    await page.waitForLoadState('domcontentloaded', { timeout });
  }

  static async waitForCount(
    locator: Locator,
    count: number,
    timeout = 30000
  ): Promise<void> {
    Logger.info(`Waiting for element count to be: ${count}`);
    await expect(locator).toHaveCount(count, { timeout });
  }

  static async waitAndClick(
    locator: Locator,
    timeout = 30000
  ): Promise<void> {
    await WaitHelpers.waitForElementVisible(locator, timeout);
    await WaitHelpers.waitForElementEnabled(locator, timeout);
    await locator.click();
  }

  static async waitAndFill(
    locator: Locator,
    value: string,
    timeout = 30000
  ): Promise<void> {
    await WaitHelpers.waitForElementVisible(locator, timeout);
    await WaitHelpers.waitForElementEnabled(locator, timeout);
    await locator.fill(value);
  }

  static async waitForElementState(
    locator: Locator,
    state: 'visible' | 'hidden' | 'stable' | 'enabled' | 'disabled',
    timeout = 30000
  ): Promise<void> {
    const stateMap = {
      visible: () => expect(locator).toBeVisible({ timeout }),
      hidden: () => expect(locator).toBeHidden({ timeout }),
      stable: () => locator.waitFor({ state: 'attached', timeout }),
      enabled: () => expect(locator).toBeEnabled({ timeout }),
      disabled: () => expect(locator).toBeDisabled({ timeout }),
    };
    await stateMap[state]();
  }
}
