import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { HomePage } from '../pages/HomePage';
import { ApiHelpers } from '../utils/apiHelpers';
import { Logger } from '../utils/logger';
import { EnvironmentManager } from '../config/environmentManager';
import { EnvConfig } from '../config/envConfig';

type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  checkoutPage: CheckoutPage;
  homePage: HomePage;
  apiHelpers: ApiHelpers;
  envManager: EnvironmentManager;
  envConfig: EnvConfig;
  log: Logger;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    Logger.info('Fixture: Creating LoginPage instance');
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    Logger.info('Fixture: Creating DashboardPage instance');
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  checkoutPage: async ({ page }, use) => {
    Logger.info('Fixture: Creating CheckoutPage instance');
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  homePage: async ({ page }, use) => {
    Logger.info('Fixture: Creating HomePage instance');
    const homePage = new HomePage(page);
    await use(homePage);
  },

  apiHelpers: async ({ request }, use) => {
    Logger.info('Fixture: Creating ApiHelpers instance');
    const apiHelpers = new ApiHelpers(request);
    await use(apiHelpers);
  },

  envManager: async ({}, use) => {
    EnvironmentManager.initialize();
    await use(EnvironmentManager);
  },

  envConfig: async ({}, use) => {
    const config = EnvConfig.getInstance();
    await use(config);
  },

  log: async ({}, use) => {
    await use(Logger);
  },
});

export const { expect, describe } = test;
