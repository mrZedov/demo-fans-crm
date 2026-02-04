import {ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus} from '@nestjs/common';
import {Request, Response} from 'express';
import {ContextLogger} from '../../logger/context-logger.js';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  public catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    const logger = new ContextLogger();

    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const error = exception instanceof HttpException ? exception.getResponse() : (exception as Error)?.message || 'Unexpected error';

    const errorMessage =
      typeof error === 'string' ? error : typeof error === 'object' && error !== null && 'message' in error ? (error as {message: string}).message : JSON.stringify(error);

    logger.error(`Exception: ${errorMessage}`, exception instanceof Error ? exception : undefined);

    response.status(status).json(error);
  }
}
