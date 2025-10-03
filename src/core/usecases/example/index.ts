import { httpClientImpl } from '@/infrastructur/axios';
import { ExampleUsecase } from './example.usecase';
import { ExampleService } from '@/core/services/example';

const example = new ExampleService(httpClientImpl);
export const exampleUsecase = new ExampleUsecase(example);
