import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AssignmentsService {
  constructor(private prisma: PrismaService) {}

  async createAssignment(data: any) {
    return this.prisma.assignment.create({ data });
  }

  async getAssignments(courseId: string) {
    return this.prisma.assignment.findMany({
      where: { courseId },
      include: { course: true, subject: true },
    });
  }
}
