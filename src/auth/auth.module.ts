import {Module} from '@nestjs/common';
import {JwtModule} from '@nestjs/jwt';
import {PassportModule} from '@nestjs/passport';
import {requiredEnvStr} from '../shared/helpers/utils.js';
import {UsersModule} from '../users/users.module.js';
import {AuthController} from './controllers/auth.controller.js';
import {JwtAuthGuard} from './guards/auth.guard.js';
import {AuthService} from './services/auth.service.js';
import {JwtStrategy} from './strategies/jwt.strategy.js';

@Module({
  imports: [
    PassportModule,
    UsersModule,
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: requiredEnvStr('JWT_KEY'),
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [JwtStrategy, AuthService, JwtAuthGuard],
  exports: [JwtAuthGuard, JwtModule],
})
export class AuthModule {}
