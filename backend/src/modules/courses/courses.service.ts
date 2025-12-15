import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCourseDto, UpdateCourseDto, QueryCoursesDto } from './dto';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(createCourseDto: CreateCourseDto) {
    const { name, code, departmentId } = createCourseDto;

    // Check if course with this code already exists
    const existingCourse = await this.prisma.course.findUnique({
      where: { code: code.trim().toUpperCase() },
    });

    if (existingCourse) {
      throw new ConflictException('Course with this code already exists');
    }

    // Check if department exists
    const department = await this.prisma.department.findUnique({
      where: { id: departmentId },
    });

    if (!department) {
      throw new NotFoundException('Department not found');
    }

    return this.prisma.course.create({
      data: {
        ...createCourseDto,
        code: code.trim().toUpperCase(),
      },
      include: {
        department: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            timetables: true,
            assignments: true,
            notices: true,
            events: true,
          },
        },
      },
    });
  }

  async findAll(queryCoursesDto: QueryCoursesDto = {}) {
    const { 
      page = 1, 
      limit = 10, 
      departmentId,
      isActive,
      search, 
      sortBy = 'name', 
      sortOrder = 'asc' 
    } = queryCoursesDto;

    const skip = (page - 1) * limit;

    const where: any = {};

    if (departmentId) {
      where.departmentId = departmentId;
    }

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { code: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [courses, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          department: {
            select: {
              id: true,
              name: true,
              code: true,
            },
          },
          _count: {
            select: {
              enrollments: true,
              timetables: true,
              assignments: true,
              notices: true,
              events: true,
            },
          },
        },
      }),
      this.prisma.course.count({ where }),
    ]);

    return {
      courses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        department: {
          select: {
            id: true,
            name: true,
            code: true,
            headOfDepartment: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        enrollments: {
          include: {
            student: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                studentId: true,
              },
            },
          },
          where: { isActive: true },
          orderBy: { enrolledAt: 'desc' },
        },
        timetables: {
          include: {
            subject: {
              select: {
                id: true,
                name: true,
                code: true,
                credits: true,
              },
            },
          },
          orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
        },
        assignments: {
          where: { isPublished: true },
          select: {
            id: true,
            title: true,
            type: true,
            dueDate: true,
            maxMarks: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
        },
        notices: {
          where: { isPublished: true },
          select: {
            id: true,
            title: true,
            type: true,
            priority: true,
            publishedAt: true,
            createdAt: true,
          },
          orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
          take: 5,
        },
        events: {
          where: { isPublished: true },
          select: {
            id: true,
            title: true,
            type: true,
            startDate: true,
            endDate: true,
            location: true,
          },
          orderBy: { startDate: 'asc' },
          take: 5,
        },
        _count: {
          select: {
            enrollments: true,
            timetables: true,
            assignments: true,
            notices: true,
            events: true,
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return course;
  }

  async findByCode(code: string) {
    return this.prisma.course.findUnique({
      where: { code: code.trim().toUpperCase() },
      include: {
        department: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            timetables: true,
            assignments: true,
            notices: true,
            events: true,
          },
        },
      },
    });
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    const course = await this.findOne(id); // Check if course exists

    if (updateCourseDto.code) {
      // Check if another course with this code already exists
      const existingCourse = await this.prisma.course.findFirst({
        where: {
          code: updateCourseDto.code.trim().toUpperCase(),
          NOT: { id },
        },
      });

      if (existingCourse) {
        throw new ConflictException('Course with this code already exists');
      }
    }

    const data: any = { ...updateCourseDto };
    if (updateCourseDto.code) {
      data.code = updateCourseDto.code.trim().toUpperCase();
    }
    if (updateCourseDto.departmentId) {
      // Check if new department exists
      const department = await this.prisma.department.findUnique({
        where: { id: updateCourseDto.departmentId },
      });

      if (!department) {
        throw new NotFoundException('Department not found');
      }
    }

    return this.prisma.course.update({
      where: { id },
      data,
      include: {
        department: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            timetables: true,
            assignments: true,
            notices: true,
            events: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const course = await this.findOne(id); // Check if course exists

    // Check if course has any active enrollments
    const enrollmentCount = await this.prisma.enrollment.count({
      where: { courseId: id, isActive: true },
    });

    if (enrollmentCount > 0) {
      throw new ConflictException(
        'Cannot delete course with active enrollments. Please remove all students first.',
      );
    }

    return this.prisma.course.delete({
      where: { id },
    });
  }

  async enrollStudent(courseId: string, studentId: string) {
    // Check if course exists
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        _count: {
          select: {
            enrollments: {
              where: { isActive: true },
            },
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    // Check if course has capacity
    if (course._count.enrollments >= course.capacity) {
      throw new ConflictException('Course is full. Cannot enroll more students.');
    }

    // Check if student exists and is active
    const student = await this.prisma.user.findFirst({
      where: { id: studentId, role: 'STUDENT', isActive: true },
    });

    if (!student) {
      throw new NotFoundException('Student not found or inactive');
    }

    // Check if student is already enrolled
    const existingEnrollment = await this.prisma.enrollment.findFirst({
      where: {
        studentId,
        courseId,
        isActive: true,
      },
    });

    if (existingEnrollment) {
      throw new ConflictException('Student is already enrolled in this course');
    }

    return this.prisma.enrollment.create({
      data: {
        studentId,
        courseId,
      },
      include: {
        student: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            studentId: true,
          },
        },
        course: {
          select: {
            id: true,
            name: true,
            code: true,
            capacity: true,
          },
        },
      },
    });
  }

  async unenrollStudent(courseId: string, studentId: string) {
    const enrollment = await this.prisma.enrollment.findFirst({
      where: {
        studentId,
        courseId,
        isActive: true,
      },
    });

    if (!enrollment) {
      throw new NotFoundException('Student is not enrolled in this course');
    }

    return this.prisma.enrollment.update({
      where: { id: enrollment.id },
      data: { isActive: false },
    });
  }

  async getEnrollments(courseId: string, page = 1, limit = 10) {
    const course = await this.findOne(courseId); // Check if course exists

    const skip = (page - 1) * limit;

    const [enrollments, total] = await Promise.all([
      this.prisma.enrollment.findMany({
        where: {
          courseId,
          isActive: true,
        },
        skip,
        take: limit,
        include: {
          student: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              studentId: true,
              currentYear: true,
              currentSemester: true,
            },
          },
        },
        orderBy: { enrolledAt: 'desc' },
      }),
      this.prisma.enrollment.count({
        where: {
          courseId,
          isActive: true,
        },
      }),
    ]);

    return {
      course: {
        id: course.id,
        name: course.name,
        code: course.code,
        capacity: course.capacity,
      },
      enrollments,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getStatistics(id: string) {
    const course = await this.findOne(id);

    const [
      totalEnrollments,
      activeEnrollments,
      currentYearStudents,
      currentSemesterStudents,
    ] = await Promise.all([
      this.prisma.enrollment.count({ where: { courseId: id } }),
      this.prisma.enrollment.count({ where: { courseId: id, isActive: true } }),
      this.prisma.enrollment.count({
        where: {
          courseId: id,
          isActive: true,
          student: { currentYear: course.department.name.includes('Computer') ? 1 : undefined },
        },
      }),
      this.prisma.enrollment.count({
        where: {
          courseId: id,
          isActive: true,
          student: { currentSemester: 1 },
        },
      }),
    ]);

    return {
      course,
      statistics: {
        enrollments: {
          total: totalEnrollments,
          active: activeEnrollments,
          availableSeats: course.capacity - activeEnrollments,
        },
        students: {
          byYear: currentYearStudents,
          bySemester: currentSemesterStudents,
        },
        academic: {
          timetables: course._count.timetables,
          assignments: course._count.assignments,
          notices: course._count.notices,
          events: course._count.events,
        },
      },
    };
  }
}
