import { APIRequestContext, APIResponse } from '@playwright/test';
import { EnvConfig } from '@config/envConfig';

interface ApiOptions {
  endpoint: string;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  data?: Record<string, unknown>;
  headers?: Record<string, string>;
  params?: Record<string, string>;
}

export class ApiHelpers {
  private request: APIRequestContext;
  private baseUrl: string;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseUrl = EnvConfig.getInstance().getApiBaseUrl();
  }

  private buildUrl(options: ApiOptions): string {
    const url = new URL(`${this.baseUrl}${options.endpoint}`);
    if (options.params) {
      Object.entries(options.params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }
    return url.toString();
  }

  private buildHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...customHeaders,
    };
  }

  async send<T = unknown>(options: ApiOptions): Promise<{
    status: number;
    data: T;
    headers: Record<string, string>;
  }> {
    const url = this.buildUrl(options);
    const headers = this.buildHeaders(options.headers);
    const method = options.method || 'GET';

    let response: APIResponse;

    switch (method) {
      case 'GET':
        response = await this.request.get(url, { headers });
        break;
      case 'POST':
        response = await this.request.post(url, {
          headers,
          data: options.data,
        });
        break;
      case 'PUT':
        response = await this.request.put(url, {
          headers,
          data: options.data,
        });
        break;
      case 'PATCH':
        response = await this.request.patch(url, {
          headers,
          data: options.data,
        });
        break;
      case 'DELETE':
        response = await this.request.delete(url, { headers });
        break;
    }

    const responseBody = (await response.json()) as T;

    return {
      status: response.status(),
      data: responseBody,
      headers: response.headers(),
    };
  }

  async getHealth(): Promise<boolean> {
    try {
      const response = await this.request.get(`${this.baseUrl}/health`);
      return response.ok();
    } catch {
      return false;
    }
  }
}
