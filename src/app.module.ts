import {MiddlewareConsumer, Module} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {APP_FILTER} from '@nestjs/core';
import {AuthModule} from './auth/auth.module.js';
import {config} from './config/config.js';
import {AppMongooseModule} from './shared/database/mongoose.module.js';
import {AllExceptionsFilter} from './shared/errors/filters/all-exceptions-filter.js';
import {requiredEnvStr} from './shared/helpers/utils.js';
import {LoggerMiddleware} from './shared/logger/logger.middleware.js';
import {LoggerModule} from './shared/logger/logger.module.js';
import {ResponseDataMiddleware} from './shared/middlewares/response-data.middleware.js';
import {UsersModule} from './users/users.module.js';

const NODE_ENV = requiredEnvStr('NODE_ENV');

@Module({
  imports: [
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
      envFilePath: `services/.env.${NODE_ENV}`,
      validationOptions: {
        allowUnknown: false,
        abortEarly: true,
      },
    }),
    AppMongooseModule,
    UsersModule,
    LoggerModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {
  public configure(consumer: MiddlewareConsumer): void {
    consumer.apply(LoggerMiddleware).forRoutes('/*path');
    consumer.apply(ResponseDataMiddleware).forRoutes('/*path');
  }
}
