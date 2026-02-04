import {Injectable, NestMiddleware} from '@nestjs/common';
import {NextFunction, Request, Response} from 'express';

@Injectable()
export class ResponseDataMiddleware implements NestMiddleware {
  //TODO: переделать на Interceptor
  public use(req: Request, res: Response, next: NextFunction): void {
    const originalJson = res.json.bind(res);

    res.json = (body: unknown) => {
      if (res.statusCode === 200 || res.statusCode === 201) {
        return originalJson({data: body});
      } else if (res.statusCode === 500) {
        return originalJson({errors: [{message: 'Internal Server Error', code: 500}]});
      } else if (res.statusCode === 401) {
        if (body && typeof body === 'object' && 'errors' in body) return originalJson(body);
        else {
          const errorObj = body && typeof body === 'object' ? {...body, code: 401} : {message: body, code: 401};
          return originalJson({errors: [errorObj]});
        }
      }
      if (body && typeof body === 'object' && 'errors' in body) {
        return originalJson({...body, statusCode: res.statusCode});
      }
      return originalJson({errors: [body]});
    };

    next();
  }
}
