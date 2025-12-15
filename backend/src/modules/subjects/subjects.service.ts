import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSubjectDto, UpdateSubjectDto, QuerySubjectsDto } from './dto';

@Injectable()
export class SubjectsService {
  constructor(private prisma: PrismaService) {}

  async create(createSubjectDto: CreateSubjectDto) {
    return this.prisma.subject.create({
      data: createSubjectDto,
      include: {
        department: { select: { id: true, name: true, code: true } },
      },
    });
  }

  async findAll(querySubjectsDto: QuerySubjectsDto = {}) {
    const { page = 1, limit = 10 } = querySubjectsDto;
    const skip = (page - 1) * limit;

    const [subjects, total] = await Promise.all([
      this.prisma.subject.findMany({
        skip,
        take: limit,
        include: { department: { select: { id: true, name: true, code: true } } },
      }),
      this.prisma.subject.count(),
    ]);

    return { subjects, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const subject = await this.prisma.subject.findUnique({
      where: { id },
      include: { department: true },
    });
    if (!subject) throw new NotFoundException('Subject not found');
    return subject;
  }

  async update(id: string, updateSubjectDto: UpdateSubjectDto) {
    return this.prisma.subject.update({ where: { id }, data: updateSubjectDto });
  }

  async remove(id: string) {
    return this.prisma.subject.delete({ where: { id } });
  }
}
