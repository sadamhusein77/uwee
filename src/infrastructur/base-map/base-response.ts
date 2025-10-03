export type BaseStatus = {
  code: number;
  message: string;
};

export type BaseResponse<T> = {
  status: BaseStatus;
  data: T;
  errors?: string;
};