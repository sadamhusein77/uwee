export type BaseUsecase<Input, Output> = {
  execute(params: Input): Promise<Output>;
};
