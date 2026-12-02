
import { IsInt, IsPositive } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  @IsPositive()
  userId: number;

  @IsInt()
  @IsPositive()
  bookId: number;
}
