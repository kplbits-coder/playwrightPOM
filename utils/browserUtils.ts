import { Page, BrowserContext, Response } from '@playwright/test';

export class BrowserUtils {
  static async waitForPageLoad(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');
  }

  static async clearBrowserCache(context: BrowserContext): Promise<void> {
    await context.clearCookies();
    await context.clearPermissions();
  }

  static async getPageTitle(page: Page): Promise<string> {
    return await page.title();
  }

  static async getCurrentUrl(page: Page): Promise<string> {
    return page.url();
  }

  static async reloadPage(page: Page): Promise<void> {
    await page.reload({ waitUntil: 'networkidle' });
  }

  static async navigateBack(page: Page): Promise<void> {
    await page.goBack({ waitUntil: 'networkidle' });
  }

  static async navigateForward(page: Page): Promise<void> {
    await page.goForward({ waitUntil: 'networkidle' });
  }

  static async getNetworkResponses(
    page: Page,
    urlPattern: string | RegExp
  ): Promise<Response[]> {
    const responses: Response[] = [];
    page.on('response', (response) => {
      if (response.url().match(urlPattern)) {
        responses.push(response);
      }
    });
    return responses;
  }

  static async blockUnwantedRequests(page: Page, patterns: string[]): Promise<void> {
    await page.route('**/*', (route) => {
      const url = route.request().url();
      const shouldBlock = patterns.some((pattern) => url.includes(pattern));
      if (shouldBlock) {
        route.abort();
      } else {
        route.continue();
      }
    });
  }

  static async mockApiResponse(
    page: Page,
    urlPattern: string,
    responseData: Record<string, unknown>,
    statusCode = 200
  ): Promise<void> {
    await page.route(urlPattern, async (route) => {
      await route.fulfill({
        status: statusCode,
        contentType: 'application/json',
        body: JSON.stringify(responseData),
      });
    });
  }
}
