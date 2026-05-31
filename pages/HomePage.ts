import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/logger';
import { WaitHelpers } from '../utils/waitHelpers';
import { CommonAssertions } from '../utils/commonAssertions';
import { UrlManager } from '../config/urlManager';

export class HomePage extends BasePage {
  private readonly header: Locator;
  private readonly footer: Locator;
  private readonly navigationMenu: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.locator('.header');
    this.footer = page.locator('.footer');
    this.navigationMenu = page.locator('.nav-menu');
    this.searchInput = page.locator('#search-input');
    this.searchButton = page.locator('#search-button');
  }

  getPageUrl(): string {
    return UrlManager.getUrl('HOME');
  }

  async verifyHomePageLoaded(): Promise<void> {
    Logger.info('Verifying home page is loaded');
    await CommonAssertions.assertPageUrl(this.page, this.getPageUrl());
    await CommonAssertions.assertElementVisible(this.header, 'Header');
    await CommonAssertions.assertElementVisible(this.navigationMenu, 'Navigation menu');
  }

  async searchFor(query: string): Promise<void> {
    Logger.info(`Searching for: ${query}`);
    await WaitHelpers.waitAndFill(this.searchInput, query);
    await WaitHelpers.waitAndClick(this.searchButton);
    await this.waitForPageReady();
  }

  async clickNavMenuItem(itemName: string): Promise<void> {
    Logger.info(`Clicking navigation menu item: ${itemName}`);
    const menuItem = this.navigationMenu.locator('a', { hasText: itemName });
    await WaitHelpers.waitAndClick(menuItem);
    await this.waitForPageReady();
  }

  async isFooterVisible(): Promise<boolean> {
    return await this.footer.isVisible();
  }

  async getFooterText(): Promise<string> {
    return await this.footer.textContent() ?? '';
  }

  async verifyHeaderDisplayed(): Promise<void> {
    await CommonAssertions.assertElementVisible(this.header, 'Header');
  }
}
