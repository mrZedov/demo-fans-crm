import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import type {HydratedDocument} from 'mongoose';

export type UsersDocument = HydratedDocument<UsersEntity>;

@Schema({collection: 'users', timestamps: true})
export class UsersEntity {
  @Prop({type: String, required: true, trim: true})
  public name: string;

  @Prop({type: String, required: true, trim: true, lowercase: true})
  public email: string;

  @Prop({type: String, required: true, trim: true})
  public phone: string;

  @Prop({type: Date, required: true})
  public dateOfBirth: Date;
}

export const UsersSchema = SchemaFactory.createForClass(UsersEntity);
UsersSchema.index({email: 1}, {unique: true});
UsersSchema.index({phone: 1});
