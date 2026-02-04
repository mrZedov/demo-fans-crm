import type {NextFunction, Request, Response} from 'express';
import {randomUUID} from 'node:crypto';
import {TraceContext} from './trace-context.js';

export function traceMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const traceId = (req.header('x-trace-id') ?? randomUUID()).toString();
  TraceContext.run(traceId, next);
}
