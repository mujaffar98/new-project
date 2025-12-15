import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateDepartmentDto, UpdateDepartmentDto, QueryDepartmentsDto } from './dto';

@Injectable()
export class DepartmentsService {
  constructor(private prisma: PrismaService) {}

  async create(createDepartmentDto: CreateDepartmentDto) {
    const { name, code } = createDepartmentDto;

    // Check if department with this name or code already exists
    const existingDepartment = await this.prisma.department.findFirst({
      where: {
        OR: [
          { name: name.trim() },
          { code: code.trim().toUpperCase() },
        ],
      },
    });

    if (existingDepartment) {
      throw new ConflictException('Department with this name or code already exists');
    }

    return this.prisma.department.create({
      data: {
        ...createDepartmentDto,
        name: name.trim(),
        code: code.trim().toUpperCase(),
      },
      include: {
        headOfDepartment: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        _count: {
          select: {
            subjects: true,
            courses: true,
            faculty: true,
          },
        },
      },
    });
  }

  async findAll(queryDepartmentsDto: QueryDepartmentsDto = {}) {
    const { page = 1, limit = 10, search, sortBy = 'name', sortOrder = 'asc' } = queryDepartmentsDto;

    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { code: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [departments, total] = await Promise.all([
      this.prisma.department.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          headOfDepartment: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
          _count: {
            select: {
              subjects: true,
              courses: true,
              faculty: true,
            },
          },
        },
      }),
      this.prisma.department.count({ where }),
    ]);

    return {
      departments,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const department = await this.prisma.department.findUnique({
      where: { id },
      include: {
        headOfDepartment: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            facultyId: true,
            employeeId: true,
          },
        },
        subjects: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            code: true,
            credits: true,
            semester: true,
            year: true,
          },
          orderBy: [{ year: 'asc' }, { semester: 'asc' }, { name: 'asc' }],
        },
        courses: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            code: true,
            capacity: true,
            _count: {
              select: { enrollments: true },
            },
          },
        },
        faculty: {
          where: { isActive: true },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            facultyId: true,
            employeeId: true,
            specialization: true,
          },
        },
        _count: {
          select: {
            subjects: true,
            courses: true,
            faculty: true,
          },
        },
      },
    });

    if (!department) {
      throw new NotFoundException('Department not found');
    }

    return department;
  }

  async findByCode(code: string) {
    return this.prisma.department.findUnique({
      where: { code: code.trim().toUpperCase() },
      include: {
        headOfDepartment: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async update(id: string, updateDepartmentDto: UpdateDepartmentDto) {
    const department = await this.findOne(id); // Check if department exists

    if (updateDepartmentDto.name || updateDepartmentDto.code) {
      const name = updateDepartmentDto.name || department.name;
      const code = updateDepartmentDto.code || department.code;

      // Check if another department with this name or code already exists
      const existingDepartment = await this.prisma.department.findFirst({
        where: {
          OR: [
            { name: name.trim() },
            { code: code.trim().toUpperCase() },
          ],
          NOT: { id },
        },
      });

      if (existingDepartment) {
        throw new ConflictException('Department with this name or code already exists');
      }
    }

    const data: any = { ...updateDepartmentDto };
    if (updateDepartmentDto.name) {
      data.name = updateDepartmentDto.name.trim();
    }
    if (updateDepartmentDto.code) {
      data.code = updateDepartmentDto.code.trim().toUpperCase();
    }

    return this.prisma.department.update({
      where: { id },
      data,
      include: {
        headOfDepartment: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        _count: {
          select: {
            subjects: true,
            courses: true,
            faculty: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const department = await this.findOne(id); // Check if department exists

    // Check if department has any active subjects or courses
    const subjectCount = await this.prisma.subject.count({
      where: { departmentId: id, isActive: true },
    });

    const courseCount = await this.prisma.course.count({
      where: { departmentId: id, isActive: true },
    });

    if (subjectCount > 0 || courseCount > 0) {
      throw new ConflictException(
        'Cannot delete department with active subjects or courses. Please deactivate or delete all related items first.',
      );
    }

    return this.prisma.department.delete({
      where: { id },
    });
  }

  async setHeadOfDepartment(id: string, userId: string) {
    // Check if department exists
    await this.findOne(id);

    // Check if user exists and is faculty
    const user = await this.prisma.user.findFirst({
      where: { id: userId, role: 'FACULTY', isActive: true },
    });

    if (!user) {
      throw new NotFoundException('Faculty member not found or inactive');
    }

    return this.prisma.department.update({
      where: { id },
      data: { headOfDepartmentId: userId },
      include: {
        headOfDepartment: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });
  }

  async removeHeadOfDepartment(id: string) {
    // Check if department exists
    await this.findOne(id);

    return this.prisma.department.update({
      where: { id },
      data: { headOfDepartmentId: null },
    });
  }

  async getStatistics(id: string) {
    const department = await this.findOne(id);

    const [
      totalSubjects,
      activeSubjects,
      totalCourses,
      activeCourses,
      totalFaculty,
      activeFaculty,
      totalStudents,
    ] = await Promise.all([
      this.prisma.subject.count({ where: { departmentId: id } }),
      this.prisma.subject.count({ where: { departmentId: id, isActive: true } }),
      this.prisma.course.count({ where: { departmentId: id } }),
      this.prisma.course.count({ where: { departmentId: id, isActive: true } }),
      this.prisma.user.count({ where: { role: 'FACULTY', isActive: true } }),
      this.prisma.user.count({ where: { role: 'FACULTY', isActive: true } }),
      this.prisma.user.count({
        where: { role: 'STUDENT', isActive: true },
        include: {
          enrollments: {
            where: {
              course: { departmentId: id },
            },
          },
        },
      }),
    ]);

    return {
      department,
      statistics: {
        subjects: { total: totalSubjects, active: activeSubjects },
        courses: { total: totalCourses, active: activeCourses },
        faculty: { total: totalFaculty, active: activeFaculty },
        students: { total: totalStudents },
      },
    };
  }
}
