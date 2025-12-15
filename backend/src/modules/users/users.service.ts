import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { PasswordUtil } from '../../common/utils/password.util';
import { CreateUserDto, UpdateUserDto, QueryUsersDto } from './dto';
import { UserRole, Gender } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const { email, password, ...userData } = createUserDto;

    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await PasswordUtil.hashPassword(password);

    return this.prisma.user.create({
      data: {
        ...userData,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: userData.role || UserRole.STUDENT,
      },
    });
  }

  async findAll(queryUsersDto: QueryUsersDto = {}) {
    const { page = 1, limit = 10, role, search, sortBy = 'createdAt', sortOrder = 'desc' } = queryUsersDto;

    const skip = (page - 1) * limit;

    const where: any = {};

    if (role) {
      where.role = role;
    }

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          isEmailVerified: true,
          lastLoginAt: true,
          createdAt: true,
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        middleName: true,
        dateOfBirth: true,
        gender: true,
        phone: true,
        address: true,
        profileImageUrl: true,
        role: true,
        isActive: true,
        isEmailVerified: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
        // Student specific
        studentId: true,
        enrollmentDate: true,
        graduationDate: true,
        currentSemester: true,
        currentYear: true,
        parentId: true,
        guardianPhone: true,
        bloodGroup: true,
        emergencyContact: true,
        // Faculty specific
        facultyId: true,
        employeeId: true,
        hireDate: true,
        qualifications: true,
        specialization: true,
        officeLocation: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id); // Check if user exists

    if (updateUserDto.email) {
      // Check if email is already taken by another user
      const existingUser = await this.prisma.user.findFirst({
        where: {
          email: updateUserDto.email.toLowerCase(),
          NOT: { id },
        },
      });

      if (existingUser) {
        throw new ConflictException('Email is already taken');
      }
    }

    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Check if user exists

    return this.prisma.user.delete({
      where: { id },
    });
  }

  async deactivate(id: string) {
    await this.findOne(id); // Check if user exists

    return this.prisma.user.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async activate(id: string) {
    await this.findOne(id); // Check if user exists

    return this.prisma.user.update({
      where: { id },
      data: { isActive: true },
    });
  }

  async updateProfileImage(id: string, profileImageUrl: string) {
    await this.findOne(id); // Check if user exists

    return this.prisma.user.update({
      where: { id },
      data: { profileImageUrl },
    });
  }

  async resetPassword(id: string, newPassword: string) {
    await this.findOne(id); // Check if user exists

    const hashedPassword = await PasswordUtil.hashPassword(newPassword);

    return this.prisma.user.update({
      where: { id },
      data: { password: hashedPassword },
    });
  }
}
