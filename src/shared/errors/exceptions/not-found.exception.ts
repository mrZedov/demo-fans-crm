import {HttpStatus} from '@nestjs/common';
import {IErrors} from '../interfaces/error.interface.js';
import {BaseHttpException} from './base-http.exception.js';

export class NotFoundException extends BaseHttpException {
  constructor(message?: string, errorCode?: number) {
    const messageException = message || 'Not found';
    const statusCode = HttpStatus.NOT_FOUND;
    const response: IErrors = {
      errors: [
        {
          code: errorCode ?? 404,
          message: messageException,
        },
      ],
    };
    super(messageException, response, statusCode);
  }
}
