import {CanActivate, ExecutionContext, Injectable} from '@nestjs/common';
import {Types} from 'mongoose';
import {UsersService} from '../../users/services/users.service.js';
import {IAuth} from '../interfaces/auth.interface.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly usersService: UsersService) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<IAuth>();
    await this.usersService.getUserById(new Types.ObjectId(request.user.id));
    return true;
  }
}
