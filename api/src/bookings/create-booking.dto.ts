
import {
  IsInt,
  IsPositive,
  IsDateString,
} from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  @IsPositive()
  userId: number;

  @IsInt()
  @IsPositive()
  spaceId: number;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;
}
