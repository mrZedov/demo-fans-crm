import {Injectable, UnauthorizedException} from '@nestjs/common';
import {PassportStrategy} from '@nestjs/passport';
import {ExtractJwt, Strategy} from 'passport-jwt';
import {requiredEnvStr} from '../../shared/helpers/utils.js';
import {IUser} from '../../shared/interfaces/user.interface.js';
import {UserItemDto} from '../../users/dtos/query-users.dto.js';
import {UsersService} from '../../users/services/users.service.js';
import {IAuthPayload} from '../interfaces/auth-payload.interface.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: requiredEnvStr('JWT_KEY'),
    });
  }

  public async validate(payload: IAuthPayload): Promise<IUser> {
    let userRec: UserItemDto;
    try {
      userRec = await this.usersService.getUserById(payload.user);
    } catch (_) {
      throw new UnauthorizedException();
    }
    if (!userRec) throw new UnauthorizedException();

    return {id: userRec._id};
  }
}
