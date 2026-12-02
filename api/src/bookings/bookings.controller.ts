
import {
  Injectable,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.booking.findMany({
      include: { space: true },
    });
  }

  async create(data: {
    userId: number;
    spaceId: number;
    startTime: Date;
    endTime: Date;
  }) {
    if (data.endTime <= data.startTime) {
      throw new ConflictException('Invalid booking time');
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: data.spaceId,
        status: { in: ['PENDING', 'CONFIRMED'] },
        startTime: { lt: data.endTime },
        endTime: { gt: data.startTime },
      },
    });

    if (conflict) {
      throw new ConflictException(
        'This space is already booked during that time',
      );
    }

    return this.prisma.booking.create({
      data,
    });
  }
}
import { CreateBookingDto } from './dto/create-booking.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
