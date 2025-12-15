import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class SupportTicketsService {
  constructor(private prisma: PrismaService) {}

  async createTicket(data: any) {
    return this.prisma.supportTicket.create({ data });
  }

  async getTickets(createdById: string) {
    return this.prisma.supportTicket.findMany({
      where: { createdById },
      include: { createdBy: true, assignedTo: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
