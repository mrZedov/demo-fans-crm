import {IError} from './error.interface.js';

export interface IEexceptionResponse {
  error?: string;
  message?: string;
  errors?: IError[];
  traceId?: string;
  context?: string;
}
