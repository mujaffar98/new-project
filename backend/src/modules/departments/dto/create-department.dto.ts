import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID, MinLength, MaxLength } from 'class-validator';

export class CreateDepartmentDto {
  @ApiProperty({ example: 'Computer Science' })
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters long' })
  @MaxLength(100, { message: 'Name cannot exceed 100 characters' })
  name: string;

  @ApiProperty({ example: 'CS' })
  @IsString()
  @MinLength(2, { message: 'Code must be at least 2 characters long' })
  @MaxLength(10, { message: 'Code cannot exceed 10 characters' })
  code: string;

  @ApiProperty({ example: 'Computer Science and Engineering Department', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Description cannot exceed 500 characters' })
  description?: string;

  @ApiProperty({ example: 'uuid-string', required: false })
  @IsOptional()
  @IsUUID()
  headOfDepartmentId?: string;
}
