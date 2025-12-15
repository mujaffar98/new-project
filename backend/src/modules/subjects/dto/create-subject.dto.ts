import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsUUID, IsOptional, Min, Max } from 'class-validator';

export class CreateSubjectDto {
  @ApiProperty({ example: 'Data Structures' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'CS201' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'Study of data structures', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 3 })
  @IsInt()
  @Min(1)
  @Max(10)
  credits: number;

  @ApiProperty({ example: 'uuid-department-id' })
  @IsUUID()
  departmentId: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  @Max(8)
  semester: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  @Max(4)
  year: number;
}
