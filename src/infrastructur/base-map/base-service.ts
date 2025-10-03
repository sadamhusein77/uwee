export abstract class BaseService<T> {
  abstract get(): Promise<T>;
  abstract getById(id: string): Promise<T>;
}
