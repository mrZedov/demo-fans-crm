import {AsyncLocalStorage} from 'node:async_hooks';

type TraceStore = {traceId: string};

export class TraceContext {
  private static STORAGE = new AsyncLocalStorage<TraceStore>();

  public static run(traceId: string, fn: () => void): void {
    this.STORAGE.run({traceId}, fn);
  }

  public static getTraceId(): string {
    return this.STORAGE.getStore()?.traceId ?? 'N/A';
  }
}
