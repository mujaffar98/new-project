import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TimetableService {
  constructor(private prisma: PrismaService) {}

  async createTimetable(data: any) {
    return this.prisma.timetable.create({ data });
  }

  async getTimetable(courseId: string) {
    return this.prisma.timetable.findMany({
      where: { courseId, isActive: true },
      include: { course: true, subject: true },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });
  }
}
