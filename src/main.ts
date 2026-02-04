import {Logger, ValidationPipe, VersioningType} from '@nestjs/common';
import {ConfigService} from '@nestjs/config';
import {NestFactory} from '@nestjs/core';
import {ValidationError} from 'class-validator';
import {AppModule} from './app.module.js';
import {getWinstonLogger} from './config/winston-logger.config.js';
import {Environment} from './shared/constants/environment.constant.js';
import {BadRequestException} from './shared/errors/exceptions/bad-request.exception.js';
import {formatErrorsHelper} from './shared/errors/helper.js';
import {traceMiddleware} from './shared/logger/trace.middleware.js';
import {WinstonNestLogger} from './shared/logger/winston-nest-logger.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {logger: new WinstonNestLogger(getWinstonLogger)});

  const configService = app.get(ConfigService);
  const API_PREFIX = configService.get<string>('API_PREFIX');
  const PORT = configService.getOrThrow<number>('PORT');

  const globalPrefix = API_PREFIX;
  if (globalPrefix) {
    app.setGlobalPrefix(globalPrefix);
  }

  app.enableVersioning({type: VersioningType.URI, defaultVersion: Environment.versionAPI});

  app.useGlobalPipes(
    new ValidationPipe({
      forbidUnknownValues: false,
      transform: true,
      whitelist: true,
      transformOptions: {excludeExtraneousValues: true, exposeUnsetFields: false},
      exceptionFactory: (errors: ValidationError[]) => new BadRequestException(formatErrorsHelper(errors), 400),
    })
  );
  app.use(traceMiddleware);

  await app.listen(PORT);
  Logger.log(`🚀 Application is running on: http://localhost:${PORT}`);
}

void bootstrap();
