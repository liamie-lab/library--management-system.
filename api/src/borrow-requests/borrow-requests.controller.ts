
import { Controller, Get } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
