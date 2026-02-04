export interface IError {
  field?: string;
  code: number;
  message: string;
  value?: string | number;
  details?: unknown;
}

export interface IErrors {
  errors?: IError[];
  message?: string;
  traceId?: string;
}
