import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async createEvent(data: any) {
    return this.prisma.event.create({ data });
  }

  async getEvents(courseId?: string) {
    return this.prisma.event.findMany({
      where: { courseId, isPublished: true },
      include: { createdBy: true, course: true },
      orderBy: { startDate: 'asc' },
    });
  }
}
