import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {UsersController} from './controllers/users.controller.js';
import {UsersEntity, UsersSchema} from './entities/users.entity.js';
import {UsersService} from './services/users.service.js';

@Module({
  imports: [MongooseModule.forFeature([{name: UsersEntity.name, schema: UsersSchema}])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
