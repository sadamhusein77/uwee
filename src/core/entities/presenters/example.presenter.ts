import type { BaseResponse } from '@/infrastructur/base-map/base-response';
import type { ExampleDomain } from '../domains/example.domain';

export class ExamplePresenter {
  presenter: BaseResponse<ExampleDomain>;

  constructor(presenter: BaseResponse<ExampleDomain>) {
    this.presenter = presenter;
  }
}
