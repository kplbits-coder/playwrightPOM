import { EnvironmentManager } from './environmentManager';

type AppModule = 'LOGIN' | 'DASHBOARD' | 'HOME' | 'PROFILE' | 'SETTINGS' | 'ADMIN';

interface UrlMap {
  [env: string]: {
    [module in AppModule]?: string;
  };
}

const urlMappings: UrlMap = {
  DEV: {
    LOGIN: 'https://www.saucedemo.com',
    DASHBOARD: 'https://www.saucedemo.com/inventory.html',
    HOME: 'https://www.saucedemo.com',
    PROFILE: 'https://www.saucedemo.com',
    SETTINGS: 'https://www.saucedemo.com',
    ADMIN: 'https://www.saucedemo.com',
  },
  QA: {
    LOGIN: 'https://www.saucedemo.com',
    DASHBOARD: 'https://www.saucedemo.com/inventory.html',
    HOME: 'https://www.saucedemo.com',
    PROFILE: 'https://www.saucedemo.com',
    SETTINGS: 'https://www.saucedemo.com',
    ADMIN: 'https://www.saucedemo.com',
  },
  STAGING: {
    LOGIN: 'https://www.saucedemo.com',
    DASHBOARD: 'https://www.saucedemo.com/inventory.html',
    HOME: 'https://www.saucedemo.com',
    PROFILE: 'https://www.saucedemo.com',
    SETTINGS: 'https://www.saucedemo.com',
    ADMIN: 'https://www.saucedemo.com',
  },
  PROD: {
    LOGIN: 'https://www.saucedemo.com',
    DASHBOARD: 'https://www.saucedemo.com/inventory.html',
    HOME: 'https://www.saucedemo.com',
    PROFILE: 'https://www.saucedemo.com',
    SETTINGS: 'https://www.saucedemo.com',
    ADMIN: 'https://www.saucedemo.com',
  },
};

export class UrlManager {
  static getUrl(module: AppModule): string {
    const currentEnv = EnvironmentManager.getCurrentEnvironment();
    const envUrls = urlMappings[currentEnv];

    if (!envUrls) {
      throw new Error(`No URL mappings found for environment: ${currentEnv}`);
    }

    const url = envUrls[module];
    if (!url) {
      throw new Error(`No URL found for module '${module}' in environment '${currentEnv}'`);
    }

    return url;
  }

  static getBaseUrl(): string {
    const currentEnv = EnvironmentManager.getCurrentEnvironment();
    return urlMappings[currentEnv]?.HOME ?? '';
  }

  static getAllUrls(): Record<string, string> {
    const currentEnv = EnvironmentManager.getCurrentEnvironment();
    return urlMappings[currentEnv] as Record<string, string> ?? {};
  }
}
