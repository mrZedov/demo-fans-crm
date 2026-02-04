import {BadRequestException, Injectable, PipeTransform} from '@nestjs/common';
import {Types} from 'mongoose';

@Injectable()
export class ParseObjectIdPipe implements PipeTransform<string, Types.ObjectId> {
  constructor(private readonly message = 'Invalid ObjectId') {}

  public transform(value: string): Types.ObjectId {
    if (!Types.ObjectId.isValid(value)) {
      throw new BadRequestException(this.message);
    }
    return new Types.ObjectId(value);
  }
}
