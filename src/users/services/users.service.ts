import {Injectable} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import type {Model, Types} from 'mongoose';
import {EValidationErrorCodes} from '../../shared/errors/error-codes.js';
import {InternalServerErrorException} from '../../shared/errors/exceptions/internal-server-error.exception.js';
import {NotFoundException} from '../../shared/errors/exceptions/not-found.exception.js';
import {ConflictException} from '../../shared/errors/exceptions/сonflict-error.exception.js';
import {buildLikeRegex} from '../../shared/errors/helper.js';
import {ContextLogger} from '../../shared/logger/context-logger.js';
import {WithLogger} from '../../shared/logger/with-logger.js';
import {CreateUserDto} from '../dtos/create-user.dto.js';
import {QueryUsersDto, UserItemDto, UsersListResponseDto} from '../dtos/query-users.dto.js';
import {UsersEntity} from '../entities/users.entity.js';

@WithLogger()
@Injectable()
export class UsersService {
  constructor(
    protected readonly logger: ContextLogger,
    @InjectModel(UsersEntity.name) private readonly usersModel: Model<UsersEntity>
  ) {}

  public async createUser(data: CreateUserDto): Promise<UserItemDto> {
    try {
      const createdUser = await this.usersModel.create({
        name: data.name,
        email: data.email,
        phone: data.phone,
        dateOfBirth: data.dateOfBirth instanceof Date ? data.dateOfBirth : new Date(data.dateOfBirth),
      });

      this.logger.log('User created', createdUser);
      return {
        _id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email,
        phone: createdUser.phone,
        dateOfBirth: createdUser.dateOfBirth,
      };
    } catch (error) {
      const mongoCode = (error as {code?: number})?.code;
      if (mongoCode === 11000) {
        this.logger.warn('Duplicate user data', {email: data.email});
        throw new ConflictException('User with this email already exists');
      }
      this.logger.error('Failed to create user', error instanceof Error ? error : undefined, {email: data.email});
      throw new InternalServerErrorException('Database error', EValidationErrorCodes.DatabaseError, error, this.logger);
    }
  }

  public async getUsers(query: QueryUsersDto): Promise<UsersListResponseDto> {
    try {
      const page = Math.max(1, Number(query.page ?? 1));
      const limit = Math.min(Math.max(1, Number(query.limit ?? 20)), 100);
      const skip = (page - 1) * limit;

      const filter: Record<string, unknown> = {};
      if (query.name) filter.name = buildLikeRegex(query.name);
      if (query.email) filter.email = buildLikeRegex(query.email);
      if (query.phone) filter.phone = buildLikeRegex(query.phone);

      const [items, total] = await Promise.all([
        this.usersModel.find(filter).select({name: 1, email: 1, phone: 1, dateOfBirth: 1}).skip(skip).limit(limit).lean(),
        this.usersModel.countDocuments(filter),
      ]);

      return {items, total, page, limit};
    } catch (error) {
      this.logger.error('Failed to get users', error instanceof Error ? error : undefined, {query});
      throw new InternalServerErrorException('Database error', EValidationErrorCodes.DatabaseError, error, this.logger);
    }
  }

  public async getUserById(id: Types.ObjectId): Promise<UserItemDto> {
    try {
      const user = await this.usersModel.findById(id).lean();
      if (!user) {
        this.logger.warn('User not found', {id});
        throw new NotFoundException(`User ${id.toHexString()} not found`, EValidationErrorCodes.InvalidParameter);
      }
      return {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        dateOfBirth: user.dateOfBirth,
      };
    } catch (error) {
      this.logger.error('Failed to get user by id', error instanceof Error ? error : undefined, {id});
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Database error', EValidationErrorCodes.DatabaseError, error, this.logger);
    }
  }
}
