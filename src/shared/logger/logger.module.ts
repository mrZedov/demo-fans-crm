import {Global, Module} from '@nestjs/common';
import {ContextLogger} from './context-logger.js';
import {LoggerMiddleware} from './logger.middleware.js';

@Global()
@Module({
  providers: [LoggerMiddleware, ContextLogger],
  exports: [LoggerMiddleware, ContextLogger],
})
export class LoggerModule {}
