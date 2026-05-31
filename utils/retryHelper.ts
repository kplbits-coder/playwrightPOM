import { Logger } from './logger';

export class RetryHelper {
  static async retry<T>(
    fn: () => Promise<T>,
    options: {
      retries?: number;
      delay?: number;
      backoff?: number;
      description?: string;
    } = {}
  ): Promise<T> {
    const {
      retries = 3,
      delay = 1000,
      backoff = 2,
      description = 'operation',
    } = options;

    let lastError: Error | undefined;
    let currentDelay = delay;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        Logger.info(`${description} - Attempt ${attempt}/${retries}`);
        return await fn();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        Logger.warn(
          `${description} - Attempt ${attempt}/${retries} failed: ${lastError.message}`
        );

        if (attempt < retries) {
          Logger.info(`Retrying in ${currentDelay}ms...`);
          await RetryHelper.delay(currentDelay);
          currentDelay *= backoff;
        }
      }
    }

    throw new Error(
      `${description} failed after ${retries} attempts. Last error: ${lastError?.message}`
    );
  }

  static async waitForCondition(
    condition: () => Promise<boolean>,
    options: {
      timeout?: number;
      interval?: number;
      description?: string;
    } = {}
  ): Promise<boolean> {
    const {
      timeout = 30000,
      interval = 500,
      description = 'condition',
    } = options;

    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      try {
        if (await condition()) {
          return true;
        }
      } catch {
        // Condition threw, continue waiting
      }
      await RetryHelper.delay(interval);
    }

    Logger.error(`Timeout waiting for: ${description}`);
    return false;
  }

  private static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
