import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/logger';
import { WaitHelpers } from '../utils/waitHelpers';
import { CommonAssertions } from '../utils/commonAssertions';
import { UrlManager } from '../config/urlManager';

export class DashboardPage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly productItems: Locator;
  private readonly shoppingCartIcon: Locator;
  private readonly menuButton: Locator;
  private readonly logoutLink: Locator;
  private readonly sortingDropdown: Locator;
  private readonly productNames: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.header_secondary_container .title');
    this.productItems = page.locator('.inventory_item');
    this.shoppingCartIcon = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.sortingDropdown = page.locator('.product_sort_container');
    this.productNames = page.locator('.inventory_item_name');
  }

  getPageUrl(): string {
    return UrlManager.getUrl('DASHBOARD');
  }

  async getPageTitleText(): Promise<string> {
    return await this.pageTitle.textContent() ?? '';
  }

  async verifyDashboardLoaded(): Promise<void> {
    Logger.info('Verifying dashboard is loaded');
    await CommonAssertions.assertPageUrl(this.page, /inventory/);
    await CommonAssertions.assertElementVisible(this.pageTitle, 'Dashboard title');
  }

  async getProductCount(): Promise<number> {
    return await this.productItems.count();
  }

  async verifyProductCount(expectedCount: number): Promise<void> {
    Logger.info(`Verifying product count: ${expectedCount}`);
    await CommonAssertions.assertElementCount(this.productItems, expectedCount, 'Products');
  }

  async clickOnProduct(productName: string): Promise<void> {
    Logger.info(`Clicking on product: ${productName}`);
    const product = this.page.locator('.inventory_item_name', { hasText: productName });
    await WaitHelpers.waitAndClick(product);
  }

  async addProductToCart(productName: string): Promise<void> {
    Logger.info(`Adding product to cart: ${productName}`);
    const addToCartButton = this.page.locator('.inventory_item', {
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    }).locator('button[id^="add-to-cart"]');
    await WaitHelpers.waitAndClick(addToCartButton);
  }

  async openShoppingCart(): Promise<void> {
    Logger.info('Opening shopping cart');
    await WaitHelpers.waitAndClick(this.shoppingCartIcon);
  }

  async logout(): Promise<void> {
    Logger.step('Logging out');
    await WaitHelpers.waitAndClick(this.menuButton);
    await WaitHelpers.waitAndClick(this.logoutLink);
  }

  async sortProductsBy(option: string): Promise<void> {
    Logger.info(`Sorting products by: ${option}`);
    await this.sortingDropdown.selectOption(option);
    await this.waitForPageReady();
  }

  async getProductNames(): Promise<string[]> {
    return await this.productNames.allTextContents();
  }

  async verifyProductNamesContain(productName: string): Promise<void> {
    const names = await this.getProductNames();
    const found = names.some((name) => name.includes(productName));
    if (!found) {
      throw new Error(`Product "${productName}" not found in the product list`);
    }
    Logger.info(`Product "${productName}" found in the product list`);
  }
}
