
import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service';
import { BorrowStatus } from '@prisma/client';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() data: { userId: number; bookId: number }) {
    return this.service.create(data);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: BorrowStatus,
  ) {
    return this.service.updateStatus(id, status);
  }
}
import { UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
@UseGuards(AdminGuard)
@Patch(':id/status')
updateStatus(
  @Param('id', ParseIntPipe) id: number,
  @Body('status') status: BorrowStatus,
) {
  return this.service.updateStatus(id, status);
}
