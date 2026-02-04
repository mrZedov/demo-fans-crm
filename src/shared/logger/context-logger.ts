import {Injectable, Scope} from '@nestjs/common';
import {getWinstonLogger} from '../../config/winston-logger.config.js';
import {TraceContext} from './trace-context.js';

@Injectable({scope: Scope.TRANSIENT})
export class ContextLogger {
  protected context: string;
  private startTimer: number | null = null;
  private title: string;

  public setContext(context: string): void {
    this.context = context;
  }

  public getContext(): string {
    return this.context;
  }

  public getTraceId(): string {
    return TraceContext.getTraceId();
  }

  public log(message: string, ...optionalParams: unknown[]): void {
    getWinstonLogger.info({message, data: this.toData(optionalParams), traceId: TraceContext.getTraceId(), context: this.context});
  }

  public warn(message: string, ...optionalParams: unknown[]): void {
    getWinstonLogger.warn({message, data: this.toData(optionalParams), traceId: TraceContext.getTraceId(), context: this.context});
  }

  public error(message: string, e?: Error, ...optionalParams: unknown[]): void {
    getWinstonLogger.error({message, data: this.toData(optionalParams), error: this.toError(e), traceId: TraceContext.getTraceId(), context: this.context});
  }

  public debug(message: string, ...optionalParams: unknown[]): void {
    getWinstonLogger.debug({message, data: this.toData(optionalParams), traceId: TraceContext.getTraceId(), context: this.context});
  }

  public start(title = '', optionalParams: unknown[]): void {
    this.startTimer = Date.now();
    this.title = title;
    this.log(`${title} start`.trim(), optionalParams);
  }

  public finish(message = ''): void {
    const endTimer = Date.now();
    const duration = this.startTimer !== null ? endTimer - this.startTimer : 0;
    this.log(`${this.title || ''} finish in ${duration}ms. ${message}`.trim(), {
      ...(this.title ? {method: this.title} : {}),
      ...(this.startTimer !== null ? {duration} : {}),
    });
  }

  private toError(e?: Error): {message: string; stack?: string; name?: string} | undefined {
    if (!e) return undefined;
    return {message: e.message, stack: e.stack, name: e.name};
  }

  private toData(optionalParams: unknown[]): Record<string, unknown> {
    if (!optionalParams.length) return {};
    if (optionalParams.length === 1 && typeof optionalParams[0] === 'object' && optionalParams[0] !== null) {
      return optionalParams[0] as Record<string, unknown>;
    }
    return {optionalParams};
  }
}
