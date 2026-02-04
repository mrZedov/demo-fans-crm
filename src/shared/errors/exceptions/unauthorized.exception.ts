import {HttpStatus} from '@nestjs/common';
import {IErrors} from '../interfaces/error.interface.js';
import {BaseHttpException} from './base-http.exception.js';

export class UnauthorizedException extends BaseHttpException {
  constructor(message?: string, errorCode?: number) {
    const messageException = message || 'Unauthorized';
    const statusCode = HttpStatus.UNAUTHORIZED;
    const response: IErrors = {
      errors: [
        {
          code: errorCode ?? 401,
          message: messageException,
        },
      ],
    };
    super(messageException, response, statusCode);
  }
}
