import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID, IsInt, Min, Max, MinLength, MaxLength } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 'Computer Science Fundamentals' })
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters long' })
  @MaxLength(100, { message: 'Name cannot exceed 100 characters' })
  name: string;

  @ApiProperty({ example: 'CS101' })
  @IsString()
  @MinLength(2, { message: 'Code must be at least 2 characters long' })
  @MaxLength(20, { message: 'Code cannot exceed 20 characters' })
  code: string;

  @ApiProperty({ example: 'Introduction to computer science concepts and programming', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Description cannot exceed 500 characters' })
  description?: string;

  @ApiProperty({ example: 'uuid-department-id' })
  @IsUUID()
  departmentId: string;

  @ApiProperty({ example: 30 })
  @IsInt()
  @Min(1, { message: 'Capacity must be at least 1' })
  @Max(500, { message: 'Capacity cannot exceed 500' })
  capacity: number;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  isActive?: boolean;
}
