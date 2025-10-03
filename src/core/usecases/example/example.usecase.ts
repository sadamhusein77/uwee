import { ExamplePresenter } from '@/core/entities/presenters/example.presenter';
import type { ExampleRepository } from '@/core/services/example';
import type { BaseUsecase } from '@/infrastructur/base-map/base-usecase';
import { AxiosError } from 'axios';

export class ExampleUsecase implements BaseUsecase<void, ExamplePresenter> {
  private exampleService: ExampleRepository;

  constructor(exampleService: ExampleRepository) {
    this.exampleService = exampleService;
  }

  async execute(): Promise<ExamplePresenter> {
    try {
      const response = await this.exampleService.get();
      const presenter = new ExamplePresenter(response);

      if (presenter.presenter.status.code === 205) {
        throw new Error('Failed');
      }

      return presenter;
    } catch (error) {
      if (error instanceof AxiosError) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  }
}
