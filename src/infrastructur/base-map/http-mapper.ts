import type { AxiosResponse } from "axios";

export const httpAxiosMapper = <T>(res: AxiosResponse<T>) => res.data;