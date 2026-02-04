import {ContextLogger} from '../../logger/context-logger.js';
import {EValidationErrorCodes} from '../error-codes.js';
import {InternalServerErrorException} from './internal-server-error.exception.js';

export class UnhandledInternalServerErrorException extends InternalServerErrorException {
  constructor(message: string, error: unknown, logger: ContextLogger) {
    const e = {message: error instanceof Error ? error.message : undefined, stack: error instanceof Error ? error.stack : undefined};
    super(message, EValidationErrorCodes.UnhandledInternalServerError, e, logger);
  }
}
