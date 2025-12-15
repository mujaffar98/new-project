import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async markAttendance(data: any) {
    return this.prisma.attendance.create({ data });
  }

  async getAttendance(courseId: string, studentId: string) {
    return this.prisma.attendance.findMany({
      where: { courseId, studentId },
      include: { student: true, course: true },
    });
  }
}
