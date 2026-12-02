
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.borrowRequest.findMany();
  }
}
