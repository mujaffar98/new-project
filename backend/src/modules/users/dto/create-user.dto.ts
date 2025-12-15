import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  IsOptional,
  IsEnum,
  IsBoolean,
  IsDateString,
  IsInt,
  Min,
  Max,
  MinLength,
} from 'class-validator';
import { UserRole, Gender } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({ example: 'john.doe@example.com' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @IsOptional()
  password?: string;

  @ApiProperty({ example: 'John' })
  @IsString()
  @MinLength(2, { message: 'First name must be at least 2 characters long' })
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  @IsString()
  @MinLength(2, { message: 'Last name must be at least 2 characters long' })
  lastName: string;

  @ApiProperty({ example: 'Michael', required: false })
  @IsOptional()
  @IsString()
  middleName?: string;

  @ApiProperty({ example: '1995-05-15', required: false })
  @IsOptional()
  @IsDateString({}, { message: 'Date of birth must be a valid date string' })
  dateOfBirth?: string;

  @ApiProperty({ enum: Gender, example: Gender.MALE, required: false })
  @IsOptional()
  @IsEnum(Gender, { message: 'Gender must be a valid enum value' })
  gender?: Gender;

  @ApiProperty({ example: '+1234567890', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: '123 Main St, City, State', required: false })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ enum: UserRole, example: UserRole.STUDENT, required: false })
  @IsOptional()
  @IsEnum(UserRole, { message: 'Role must be a valid enum value' })
  role?: UserRole;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  // Student specific fields
  @ApiProperty({ example: 'STU001', required: false })
  @IsOptional()
  @IsString()
  studentId?: string;

  @ApiProperty({ example: '2023-09-01', required: false })
  @IsOptional()
  @IsDateString({}, { message: 'Enrollment date must be a valid date string' })
  enrollmentDate?: string;

  @ApiProperty({ example: '2027-06-30', required: false })
  @IsOptional()
  @IsDateString({}, { message: 'Graduation date must be a valid date string' })
  graduationDate?: string;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(8)
  currentSemester?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(4)
  currentYear?: number;

  @ApiProperty({ example: '+1234567891', required: false })
  @IsOptional()
  @IsString()
  guardianPhone?: string;

  @ApiProperty({ example: 'A+', required: false })
  @IsOptional()
  @IsString()
  bloodGroup?: string;

  @ApiProperty({ example: '+1234567892', required: false })
  @IsOptional()
  @IsString()
  emergencyContact?: string;

  // Faculty specific fields
  @ApiProperty({ example: 'FAC001', required: false })
  @IsOptional()
  @IsString()
  facultyId?: string;

  @ApiProperty({ example: 'EMP001', required: false })
  @IsOptional()
  @IsString()
  employeeId?: string;

  @ApiProperty({ example: '2020-01-15', required: false })
  @IsOptional()
  @IsDateString({}, { message: 'Hire date must be a valid date string' })
  hireDate?: string;

  @ApiProperty({ example: 'PhD in Computer Science', required: false })
  @IsOptional()
  @IsString()
  qualifications?: string;

  @ApiProperty({ example: 'Machine Learning', required: false })
  @IsOptional()
  @IsString()
  specialization?: string;

  @ApiProperty({ example: 'Room 101, Building A', required: false })
  @IsOptional()
  @IsString()
  officeLocation?: string;
}
