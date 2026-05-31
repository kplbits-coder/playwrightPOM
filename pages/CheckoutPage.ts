import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/logger';
import { WaitHelpers } from '../utils/waitHelpers';
import { CommonAssertions } from '../utils/commonAssertions';

export class CheckoutPage extends BasePage {
  private readonly checkoutButton: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly zipCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly completeHeader: Locator;
  private readonly completeText: Locator;
  private readonly cartItem: Locator;
  private readonly cartQuantity: Locator;
  private readonly summaryTotal: Locator;
  private readonly cancelButton: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.zipCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.cartItem = page.locator('.cart_item');
    this.cartQuantity = page.locator('.cart_quantity');
    this.summaryTotal = page.locator('[data-test="total-label"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  getPageUrl(): string {
    return '';
  }

  async clickCheckout(): Promise<void> {
    Logger.step('Proceeding to checkout');
    await WaitHelpers.waitAndClick(this.checkoutButton);
  }

  async fillCheckoutInformation(firstName: string, lastName: string, zipCode: string): Promise<void> {
    Logger.step('Filling checkout information');
    Logger.info(`Entering first name: ${firstName}`);
    await WaitHelpers.waitAndFill(this.firstNameInput, firstName);
    Logger.info(`Entering last name: ${lastName}`);
    await WaitHelpers.waitAndFill(this.lastNameInput, lastName);
    Logger.info(`Entering zip code: ${zipCode}`);
    await WaitHelpers.waitAndFill(this.zipCodeInput, zipCode);
  }

  async clickContinue(): Promise<void> {
    Logger.step('Continuing to overview');
    await WaitHelpers.waitAndClick(this.continueButton);
    await this.waitForPageReady();
  }

  async clickFinish(): Promise<void> {
    Logger.step('Completing order');
    await WaitHelpers.waitAndClick(this.finishButton);
    await this.waitForPageReady();
  }

  async clickCancel(): Promise<void> {
    Logger.step('Cancelling checkout');
    await WaitHelpers.waitAndClick(this.cancelButton);
    await this.waitForPageReady();
  }

  async clickBackHome(): Promise<void> {
    Logger.step('Returning to products');
    await WaitHelpers.waitAndClick(this.backHomeButton);
    await this.waitForPageReady();
  }

  async verifyCartHasItems(expectedCount: number): Promise<void> {
    Logger.info(`Verifying cart has ${expectedCount} item(s)`);
    await CommonAssertions.assertElementCount(this.cartItem, expectedCount, 'Cart items');
  }

  async verifyProductInCart(productName: string): Promise<void> {
    Logger.info(`Verifying product in cart: ${productName}`);
    const product = this.page.locator('.inventory_item_name', { hasText: productName });
    await CommonAssertions.assertElementVisible(product, `Product: ${productName}`);
  }

  async verifyCheckoutOverview(): Promise<void> {
    Logger.info('Verifying checkout overview');
    await CommonAssertions.assertElementVisible(this.finishButton, 'Finish button');
    await CommonAssertions.assertElementVisible(this.summaryTotal, 'Order total');
  }

  async verifyOrderComplete(): Promise<void> {
    Logger.info('Verifying order complete');
    await CommonAssertions.assertElementVisible(this.completeHeader, 'Complete header');
    await CommonAssertions.assertElementVisible(this.backHomeButton, 'Back home button');
  }

  async getCompleteHeaderText(): Promise<string> {
    return await this.completeHeader.textContent() ?? '';
  }

  async getCompleteText(): Promise<string> {
    return await this.completeText.textContent() ?? '';
  }

  async getOrderTotal(): Promise<string> {
    return await this.summaryTotal.textContent() ?? '';
  }

  async verifyCheckoutPageLoaded(): Promise<void> {
    Logger.info('Verifying checkout page loaded');
    await CommonAssertions.assertElementVisible(this.firstNameInput, 'First name input');
  }

  async verifyOverviewPageLoaded(): Promise<void> {
    Logger.info('Verifying overview page loaded');
    await CommonAssertions.assertElementVisible(this.finishButton, 'Finish button');
  }

  async verifyCompletePageLoaded(): Promise<void> {
    Logger.info('Verifying complete page loaded');
    await CommonAssertions.assertElementVisible(this.completeHeader, 'Complete header');
  }
}
