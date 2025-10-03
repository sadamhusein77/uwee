import type { ExampleDomain } from "@/core/entities/domains/example.domain";
import { HttpClient } from "@/infrastructur/axios/http-client.lib";
import type { BaseResponse } from "@/infrastructur/base-map/base-response";
import { httpAxiosMapper } from "@/infrastructur/base-map/http-mapper";
import type { AxiosResponse, AxiosRequestConfig } from "axios";

export abstract class ExampleRepository {
  abstract get(): Promise<BaseResponse<ExampleDomain>>;
}

export class ExampleService extends ExampleRepository {
  static url: string = '/v1/example';

  private readonly http: HttpClient;

  constructor(http: HttpClient) {
    super();
    this.http = http;
  }

  async get(): Promise<BaseResponse<ExampleDomain>> {
    const response = await this.http.request<AxiosResponse<BaseResponse<ExampleDomain>>, AxiosRequestConfig>({
      url: ExampleService.url,
      method: 'GET'
    });
    return httpAxiosMapper(response as AxiosResponse);
  }
}
