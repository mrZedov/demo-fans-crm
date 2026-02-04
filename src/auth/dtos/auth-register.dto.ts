import {Expose, Type} from 'class-transformer';
import {IsDate, IsEmail, IsString} from 'class-validator';

export class AuthRegisterRequestDTO {
  @Expose()
  @IsString()
  public name: string;

  @Expose()
  @IsEmail()
  public email: string;

  @Expose()
  @IsString()
  public phone: string;

  @Expose()
  @Type(() => Date)
  @IsDate()
  public dateOfBirth: Date;
}
