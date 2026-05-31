import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig): Promise<void> {
  console.log(`\n========================================`);
  console.log(`  Global Teardown Complete`);
  console.log(`========================================\n`);
}

export default globalTeardown;
