export class DataGenerator {
  static randomString(length = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static randomNumber(min = 100, max = 9999): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static randomEmail(): string {
    const domains = ['example.com', 'test.com', 'mail.com'];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    return `${DataGenerator.randomString(8).toLowerCase()}@${domain}`;
  }

  static randomPhone(): string {
    const area = DataGenerator.randomNumber(200, 999);
    const prefix = DataGenerator.randomNumber(200, 999);
    const line = DataGenerator.randomNumber(1000, 9999);
    return `+1${area}${prefix}${line}`;
  }

  static randomBoolean(): boolean {
    return Math.random() >= 0.5;
  }

  static randomArrayElement<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  static randomFutureDate(daysAhead = 30): string {
    const date = new Date();
    date.setDate(date.getDate() + Math.floor(Math.random() * daysAhead) + 1);
    return date.toISOString().split('T')[0];
  }

  static randomPastDate(daysBack = 365): string {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * daysBack));
    return date.toISOString().split('T')[0];
  }

  static generateUserPayload(): Record<string, unknown> {
    return {
      firstName: DataGenerator.randomString(6),
      lastName: DataGenerator.randomString(8),
      email: DataGenerator.randomEmail(),
      phone: DataGenerator.randomPhone(),
      dateOfBirth: DataGenerator.randomPastDate(10000),
      isActive: DataGenerator.randomBoolean(),
    };
  }

  static generateProductPayload(): Record<string, unknown> {
    const categories = ['Electronics', 'Clothing', 'Books', 'Home'];
    return {
      name: `Product_${DataGenerator.randomString(8)}`,
      price: DataGenerator.randomNumber(1, 1000),
      category: DataGenerator.randomArrayElement(categories),
      inStock: DataGenerator.randomBoolean(),
      description: `Description for product ${DataGenerator.randomString(20)}`,
    };
  }
}
