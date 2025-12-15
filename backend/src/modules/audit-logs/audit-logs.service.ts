import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuditLogsService {
  constructor(private prisma: PrismaService) {}

  async createLog(data: any) {
    return this.prisma.auditLog.create({ data });
  }

  async getLogs(userId: string) {
    return this.prisma.auditLog.findMany({
      where: { userId },
      include: { user: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }
}
