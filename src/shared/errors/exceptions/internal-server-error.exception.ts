import {HttpStatus} from '@nestjs/common';
import {ContextLogger} from '../../logger/context-logger.js';
import {EValidationErrorCodes} from '../error-codes.js';
import {IErrors} from '../interfaces/error.interface.js';
import {BaseHttpException} from './base-http.exception.js';

export class InternalServerErrorException extends BaseHttpException {
  constructor(message: string, errorCode?: number, error?: unknown, logger?: ContextLogger) {
    const response: IErrors = {
      errors: [
        {
          code: errorCode || EValidationErrorCodes.UnhandledInternalServerError,
          message: message,
        },
      ],
    };
    if (error && response.errors && response.errors[0]) {
      response.errors[0].details = JSON.stringify(error);
    }

    super(message, response, HttpStatus.INTERNAL_SERVER_ERROR, logger);
  }
}
