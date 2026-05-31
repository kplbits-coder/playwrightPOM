import { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig): Promise<void> {
  const env = process.env.ENV || 'QA';
  console.log(`\n========================================`);
  console.log(`  Environment: ${env}`);
  console.log(`  Workers: ${config.workers}`);
  console.log(`  Projects: ${config.projects.map((p) => p.name).join(', ')}`);
  console.log(`========================================\n`);
}

export default globalSetup;
