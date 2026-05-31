import { EnvConfig, EnvironmentConfig } from './envConfig';

type EnvType = 'DEV' | 'QA' | 'STAGING' | 'PROD';

export class EnvironmentManager {
  private static currentEnv: EnvType;
  private static config: EnvironmentConfig;

  static initialize(): void {
    const envFromDotEnv = (process.env.ENV || 'QA').toUpperCase() as EnvType;
    EnvironmentManager.currentEnv = envFromDotEnv;
    EnvironmentManager.config = EnvConfig.getInstance().getConfig();
  }

  static getCurrentEnvironment(): EnvType {
    if (!EnvironmentManager.currentEnv) {
      EnvironmentManager.initialize();
    }
    return EnvironmentManager.currentEnv;
  }

  static isEnvironment(env: EnvType): boolean {
    return EnvironmentManager.getCurrentEnvironment() === env;
  }

  static getEnvironmentDetails(): string {
    const env = EnvironmentManager.getCurrentEnvironment();
    switch (env) {
      case 'DEV':
        return 'Running against Development environment';
      case 'QA':
        return 'Running against QA environment';
      case 'STAGING':
        return 'Running against Staging environment';
      case 'PROD':
        return 'Running against Production environment';
      default:
        return 'Unknown environment';
    }
  }

  static isProduction(): boolean {
    return EnvironmentManager.getCurrentEnvironment() === 'PROD';
  }

  static isDevelopment(): boolean {
    return EnvironmentManager.getCurrentEnvironment() === 'DEV';
  }

  static isQA(): boolean {
    return EnvironmentManager.getCurrentEnvironment() === 'QA';
  }

  static isStaging(): boolean {
    return EnvironmentManager.getCurrentEnvironment() === 'STAGING';
  }

  static getTimeoutMultiplier(): number {
    switch (EnvironmentManager.getCurrentEnvironment()) {
      case 'DEV':
        return 1;
      case 'QA':
        return 1;
      case 'STAGING':
        return 1.5;
      case 'PROD':
        return 2;
      default:
        return 1;
    }
  }
}
