import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MarksService {
  constructor(private prisma: PrismaService) {}

  async createMark(data: any) {
    return this.prisma.mark.create({ data });
  }

  async getMarks(studentId: string) {
    return this.prisma.mark.findMany({
      where: { studentId },
      include: { assignment: true, student: true },
    });
  }
}
