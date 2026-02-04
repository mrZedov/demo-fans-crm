import {ValidationError} from 'class-validator';
import {EValidationErrorCodes} from './error-codes.js';
import {IError} from './interfaces/error.interface.js';

export const formatErrorsHelper = (errors: ValidationError[], property = ''): IError[] => {
  const result: IError[] = [];
  const parentProperty = property + (property ? '.' : '');

  for (const error of errors) {
    if (error.children && error.children.length) {
      result.push(...formatErrorsHelper(error.children, parentProperty + error.property));
    } else if (error.constraints) {
      for (const contextKey of Object.keys(error.constraints)) {
        const errorCode = error.contexts?.[contextKey]?.errorCode ?? EValidationErrorCodes[contextKey as keyof typeof EValidationErrorCodes] ?? EValidationErrorCodes.DefaultCode;
        result.push({
          field: parentProperty + error.property,
          code: errorCode,
          message: (errorCode === EValidationErrorCodes.DefaultCode ? contextKey + ': ' : '') + error.constraints[contextKey],
        });
      }
    }
  }

  return result;
};

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildLikeRegex(value: string): RegExp {
  return new RegExp(escapeRegex(value), 'i');
}
