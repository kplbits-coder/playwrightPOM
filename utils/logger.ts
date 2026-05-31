import * as fs from 'fs';
import * as path from 'path';

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
}

export class Logger {
  private static logDir = path.resolve(__dirname, '..', 'logs');
  private static logFile: string;
  private static initialized = false;

  private static initialize(): void {
    if (!Logger.initialized) {
      if (!fs.existsSync(Logger.logDir)) {
        fs.mkdirSync(Logger.logDir, { recursive: true });
      }
      const date = new Date().toISOString().split('T')[0];
      Logger.logFile = path.join(Logger.logDir, `test-run-${date}.log`);
      Logger.initialized = true;
    }
  }

  private static formatMessage(level: LogLevel, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message}`;
  }

  static info(message: string): void {
    Logger.initialize();
    const formatted = Logger.formatMessage(LogLevel.INFO, message);
    console.log(formatted);
    fs.appendFileSync(Logger.logFile, formatted + '\n');
  }

  static warn(message: string): void {
    Logger.initialize();
    const formatted = Logger.formatMessage(LogLevel.WARN, message);
    console.warn(formatted);
    fs.appendFileSync(Logger.logFile, formatted + '\n');
  }

  static error(message: string, error?: Error): void {
    Logger.initialize();
    const errorMsg = error ? `${message} | ${error.message}\n${error.stack}` : message;
    const formatted = Logger.formatMessage(LogLevel.ERROR, errorMsg);
    console.error(formatted);
    fs.appendFileSync(Logger.logFile, formatted + '\n');
  }

  static debug(message: string): void {
    Logger.initialize();
    if (process.env.DEBUG === 'true') {
      const formatted = Logger.formatMessage(LogLevel.DEBUG, message);
      console.debug(formatted);
      fs.appendFileSync(Logger.logFile, formatted + '\n');
    }
  }

  static step(stepName: string): void {
    Logger.info(`--- Step: ${stepName} ---`);
  }
}
