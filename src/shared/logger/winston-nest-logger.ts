import {LoggerService} from '@nestjs/common';
import type {Logger} from 'winston';

export class WinstonNestLogger implements LoggerService {
  constructor(private readonly logger: Logger) {}

  public log(message: string, context?: string): void {
    this.logger.info(message, {context});
  }

  public error(message: string, trace?: string, context?: string): void {
    this.logger.error(message, {trace, context});
  }

  public warn(message: string, context?: string): void {
    this.logger.warn(message, {context});
  }

  public debug(message: string, context?: string): void {
    this.logger.debug?.(message, {context});
  }

  public verbose(message: string, context?: string): void {
    this.logger.verbose?.(message, {context});
  }
}
