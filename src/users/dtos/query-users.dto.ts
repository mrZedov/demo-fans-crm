import {Expose, Type} from 'class-transformer';
import {IsInt, IsOptional, IsString, Min} from 'class-validator';
import {Types} from 'mongoose';
import {UsersEntity} from '../entities/users.entity.js';

export class QueryUsersDto {
  @Expose()
  @IsOptional()
  @IsString()
  public name?: string;

  @Expose()
  @IsOptional()
  @IsString()
  public email?: string;

  @Expose()
  @IsOptional()
  @IsString()
  public phone?: string;

  @Expose()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  public page = 1;

  @Expose()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  public limit = 20;
}

export class UserItemDto extends UsersEntity {
  public _id: Types.ObjectId;
}

export class UsersListResponseDto {
  public items: UserItemDto[];
  public total: number;
  public page: number;
  public limit: number;
}
