import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class FeesService {
  constructor(private prisma: PrismaService) {}

  async createFee(data: any) {
    return this.prisma.feePayment.create({ data });
  }

  async getStudentFees(studentId: string) {
    return this.prisma.feePayment.findMany({
      where: { studentId },
      include: { student: true },
      orderBy: { dueDate: 'desc' },
    });
  }
}
