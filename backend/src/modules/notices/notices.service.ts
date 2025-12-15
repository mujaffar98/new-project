import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class NoticesService {
  constructor(private prisma: PrismaService) {}

  async createNotice(data: any) {
    return this.prisma.notice.create({ data });
  }

  async getNotices(courseId?: string) {
    return this.prisma.notice.findMany({
      where: { courseId, isPublished: true },
      include: { createdBy: true, course: true },
      orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
    });
  }
}
