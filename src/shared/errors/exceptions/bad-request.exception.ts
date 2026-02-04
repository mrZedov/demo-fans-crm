import {HttpStatus} from '@nestjs/common';
import {EValidationErrorCodes} from '../error-codes.js';
import {IError, IErrors} from '../interfaces/error.interface.js';
import {BaseHttpException} from './base-http.exception.js';

export class BadRequestException extends BaseHttpException {
  constructor(message: IError[] | IError | string, statusCode?: HttpStatus, errorCode?: EValidationErrorCodes) {
    let response: IErrors;
    let messageException = 'Bad request exception';
    if (typeof message === 'string') {
      response = {errors: [{code: errorCode ?? 0, message: message}]};
      messageException = message;
    } else if (Array.isArray(message)) response = {errors: message};
    else if (message) response = {errors: [message]};
    else response = {errors: []};

    super(messageException, response, statusCode ?? HttpStatus.BAD_REQUEST);
  }
}
