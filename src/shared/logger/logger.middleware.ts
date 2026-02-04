import {Injectable, NestMiddleware} from '@nestjs/common';
import {NextFunction, Request, Response} from 'express';
import {getWinstonLogger} from '../../config/winston-logger.config.js';
import {TraceContext} from './trace-context.js';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  public use(req: Request, res: Response, next: NextFunction): void {
    const traceId = TraceContext.getTraceId();
    const {method, originalUrl} = req;
    const startTime = Date.now();
    getWinstonLogger.info({
      message: `[${method}] ${originalUrl} - start`,
      traceId,
    });

    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const message = `[${method}] ${originalUrl} - ${res.statusCode} (${duration}ms)`;
      const endpoint = `[${method}] ${originalUrl}`;

      if (res.statusCode >= 500) {
        getWinstonLogger.error({message, traceId, duration, endpoint, status: res.statusCode});
      } else if (res.statusCode >= 400) {
        getWinstonLogger.warn({message, traceId, duration, endpoint, status: res.statusCode});
      } else {
        getWinstonLogger.info({message, traceId, duration, endpoint, status: res.statusCode});
      }
    });

    next();
  }
}
