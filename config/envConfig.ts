import * as fs from 'fs';
import * as path from 'path';

export interface EnvironmentConfig {
  env: string;
  description: string;
  baseUrl: string;
  apiBaseUrl: string;
  credentials: {
    admin: { username: string; password: string };
    user: { username: string; password: string };
  };
  timeouts: {
    implicitWait: number;
    explicitWait: number;
    pageLoadWait: number;
  };
  features: {
    enableLogging: boolean;
    enableScreenshots: boolean;
  };
}

export class EnvConfig {
  private static instance: EnvConfig;
  private config: EnvironmentConfig;

  private constructor() {
    const env = (process.env.ENV || 'QA').toLowerCase();
    const envFilePath = path.resolve(__dirname, '..', 'environments', `${env}.json`);

    if (!fs.existsSync(envFilePath)) {
      throw new Error(`Environment configuration file not found: ${envFilePath}`);
    }

    const rawData = fs.readFileSync(envFilePath, 'utf-8');
    this.config = JSON.parse(rawData) as EnvironmentConfig;
  }

  public static getInstance(): EnvConfig {
    if (!EnvConfig.instance) {
      EnvConfig.instance = new EnvConfig();
    }
    return EnvConfig.instance;
  }

  public getConfig(): EnvironmentConfig {
    return this.config;
  }

  public getBaseUrl(): string {
    return this.config.baseUrl;
  }

  public getApiBaseUrl(): string {
    return this.config.apiBaseUrl;
  }

  public getCredentials(role: 'admin' | 'user'): { username: string; password: string } {
    return this.config.credentials[role];
  }

  public getTimeout(waitType: 'implicitWait' | 'explicitWait' | 'pageLoadWait'): number {
    return this.config.timeouts[waitType];
  }

  public isFeatureEnabled(feature: 'enableLogging' | 'enableScreenshots'): boolean {
    return this.config.features[feature];
  }

  public getCurrentEnv(): string {
    return this.config.env;
  }
}
