import {Body, Controller, Get, Param, Post, Query, UseGuards} from '@nestjs/common';
import {AuthGuard} from '@nestjs/passport';
import {Types} from 'mongoose';
import {JwtAuthGuard} from '../../auth/guards/auth.guard.js';
import {UserEndpoint} from '../../shared/endpoints/users.endpoint.js';
import {ParseObjectIdPipe} from '../../shared/pipes/parse-object-id.pipe.js';
import {CreateUserDto} from '../dtos/create-user.dto.js';
import {QueryUsersDto, UserItemDto, UsersListResponseDto} from '../dtos/query-users.dto.js';
import {UsersService} from '../services/users.service.js';

@Controller(UserEndpoint.GroupAPI)
@UseGuards(AuthGuard('jwt'), JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  public async createUser(@Body() body: CreateUserDto): Promise<UserItemDto> {
    return this.usersService.createUser(body);
  }

  @Get()
  public async getUsers(@Query() query: QueryUsersDto): Promise<UsersListResponseDto> {
    return this.usersService.getUsers(query);
  }

  @Get(':id')
  public async getUserById(@Param('id', new ParseObjectIdPipe('User id is invalid')) id: Types.ObjectId): Promise<UserItemDto> {
    return this.usersService.getUserById(id);
  }
}
