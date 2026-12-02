
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BorrowStatus } from '@prisma/client';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.borrowRequest.findMany();
  }

  async create(data: { userId: number; bookId: number }) {
    return this.prisma.borrowRequest.create({
      data: {
        userId: data.userId,
        bookId: data.bookId,
        status: BorrowStatus.PENDING,
      },
    });
  }

  async updateStatus(id: number, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status },
    });
  }
}
