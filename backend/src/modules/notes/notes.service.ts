import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class NotesService {
  constructor(private prisma: PrismaService) {}

  async createNote(data: any) {
    return this.prisma.note.create({ data });
  }

  async getNotes(subjectId: string) {
    return this.prisma.note.findMany({
      where: { subjectId, isPublic: true },
      include: { uploadedBy: true, subject: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
