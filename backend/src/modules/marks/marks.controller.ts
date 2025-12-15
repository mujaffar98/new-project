import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MarksService } from './marks.service';

@ApiTags('Marks')
@Controller('marks')
export class MarksController {
  constructor(private readonly marksService: MarksService) {}

  @Post()
  create(@Body() data: any) {
    return this.marksService.createMark(data);
  }

  @Get('student/:studentId')
  getStudentMarks(@Param('studentId') studentId: string) {
    return this.marksService.getMarks(studentId);
  }
}
