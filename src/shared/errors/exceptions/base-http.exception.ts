import {HttpException} from '@nestjs/common';
import {ContextLogger} from '../../logger/context-logger.js';
import {IErrors} from '../interfaces/error.interface.js';
import {IEexceptionResponse} from '../interfaces/exception-response.interface.js';

export class BaseHttpException extends HttpException {
  constructor(message: string, response: IErrors, statusCode: number, logger?: ContextLogger) {
    const httpResponse: IEexceptionResponse = {...response, message};
    if (logger) {
      httpResponse.traceId = logger.getTraceId();
      httpResponse.context = logger.getContext();
    }

    super(httpResponse, statusCode);
  }
}
