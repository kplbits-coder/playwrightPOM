import { Page, Locator, expect } from '@playwright/test';
import { Logger } from './logger';

export class CommonAssertions {
  static async assertPageUrl(page: Page, expectedUrl: string | RegExp): Promise<void> {
    Logger.info(`Asserting page URL matches: ${expectedUrl}`);
    if (expectedUrl instanceof RegExp) {
      await expect(page).toHaveURL(expectedUrl);
    } else {
      await expect(page).toHaveURL(expectedUrl);
    }
  }

  static async assertPageTitle(page: Page, expectedTitle: string | RegExp): Promise<void> {
    Logger.info(`Asserting page title matches: ${expectedTitle}`);
    await expect(page).toHaveTitle(expectedTitle);
  }

  static async assertElementVisible(locator: Locator, description = 'Element'): Promise<void> {
    Logger.info(`Asserting ${description} is visible`);
    await expect(locator).toBeVisible();
  }

  static async assertElementHidden(locator: Locator, description = 'Element'): Promise<void> {
    Logger.info(`Asserting ${description} is hidden`);
    await expect(locator).toBeHidden();
  }

  static async assertElementEnabled(locator: Locator, description = 'Element'): Promise<void> {
    Logger.info(`Asserting ${description} is enabled`);
    await expect(locator).toBeEnabled();
  }

  static async assertElementDisabled(locator: Locator, description = 'Element'): Promise<void> {
    Logger.info(`Asserting ${description} is disabled`);
    await expect(locator).toBeDisabled();
  }

  static async assertElementText(
    locator: Locator,
    expectedText: string | RegExp,
    description = 'Element'
  ): Promise<void> {
    Logger.info(`Asserting ${description} text matches: ${expectedText}`);
    await expect(locator).toHaveText(expectedText);
  }

  static async assertElementContainsText(
    locator: Locator,
    expectedText: string,
    description = 'Element'
  ): Promise<void> {
    Logger.info(`Asserting ${description} contains text: ${expectedText}`);
    await expect(locator).toContainText(expectedText);
  }

  static async assertInputValue(
    locator: Locator,
    expectedValue: string,
    description = 'Input'
  ): Promise<void> {
    Logger.info(`Asserting ${description} has value: ${expectedValue}`);
    await expect(locator).toHaveValue(expectedValue);
  }

  static async assertElementCount(
    locator: Locator,
    expectedCount: number,
    description = 'Elements'
  ): Promise<void> {
    Logger.info(`Asserting ${description} count is: ${expectedCount}`);
    await expect(locator).toHaveCount(expectedCount);
  }

  static async assertCheckboxChecked(locator: Locator, description = 'Checkbox'): Promise<void> {
    Logger.info(`Asserting ${description} is checked`);
    await expect(locator).toBeChecked();
  }

  static async assertCheckboxUnchecked(
    locator: Locator,
    description = 'Checkbox'
  ): Promise<void> {
    Logger.info(`Asserting ${description} is unchecked`);
    await expect(locator).not.toBeChecked();
  }

  static async assertPageContainsText(page: Page, text: string): Promise<void> {
    Logger.info(`Asserting page contains text: ${text}`);
    await expect(page.getByText(text)).toBeVisible();
  }

  static async assertUrlContains(page: Page, text: string): Promise<void> {
    Logger.info(`Asserting URL contains: ${text}`);
    await expect(page).toHaveURL(new RegExp(text));
  }
}
