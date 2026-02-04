import {Body, Controller, Post} from '@nestjs/common';
import {AuthEndppoint} from '../../shared/endpoints/auth.endpoint.js';
import {AuthRegisterRequestDTO} from '../dtos/auth-register.dto.js';
import {AuthService} from '../services/auth.service.js';

@Controller(AuthEndppoint.GroupAPI)
export class AuthController {
  constructor(private readonly registerPhoneService: AuthService) {}

  @Post(AuthEndppoint.EController.Register)
  public async register(@Body() body: AuthRegisterRequestDTO): Promise<any> {
    //+++
    return await this.registerPhoneService.registerUser(body);
  }
}
