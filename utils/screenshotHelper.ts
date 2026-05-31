import { Page, TestInfo } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export class ScreenshotHelper {
  private static screenshotDir = path.resolve(__dirname, '..', 'screenshots');

  static ensureDirectoryExists(): void {
    if (!fs.existsSync(ScreenshotHelper.screenshotDir)) {
      fs.mkdirSync(ScreenshotHelper.screenshotDir, { recursive: true });
    }
  }

  static async captureScreenshot(
    page: Page,
    name: string
  ): Promise<string> {
    ScreenshotHelper.ensureDirectoryExists();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `${name}-${timestamp}.png`;
    const filePath = path.join(ScreenshotHelper.screenshotDir, fileName);
    await page.screenshot({ path: filePath, fullPage: true });
    return filePath;
  }

  static async captureElementScreenshot(
    locator: ReturnType<Page['locator']>,
    name: string
  ): Promise<string> {
    ScreenshotHelper.ensureDirectoryExists();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `element-${name}-${timestamp}.png`;
    const filePath = path.join(ScreenshotHelper.screenshotDir, fileName);
    await locator.screenshot({ path: filePath });
    return filePath;
  }

  static async attachScreenshotToReport(
    page: Page,
    testInfo: TestInfo,
    name: string
  ): Promise<void> {
    const screenshotPath = await ScreenshotHelper.captureScreenshot(page, name);
    await testInfo.attach(name, {
      path: screenshotPath,
      contentType: 'image/png',
    });
  }
}
