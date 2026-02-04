import {Injectable} from '@nestjs/common';
import {JwtService} from '@nestjs/jwt';
import {UsersService} from '../../users/services/users.service.js';
import {AuthRegisterRequestDTO} from '../dtos/auth-register.dto.js';
import {IAuthPayload} from '../interfaces/auth-payload.interface.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService
  ) {}

  public async registerUser(data: AuthRegisterRequestDTO): Promise<any> {
    const userRec = await this.usersService.createUser(data);
    return {data: {jwt: this.generateJWTByUserId({user: userRec._id})}};
  }

  public generateJWTByUserId(payload: IAuthPayload): string {
    return this.jwtService.sign(payload);
  }
}
