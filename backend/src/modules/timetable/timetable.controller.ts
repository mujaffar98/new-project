import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TimetableService } from './timetable.service';

@ApiTags('Timetable')
@Controller('timetable')
export class TimetableController {
  constructor(private readonly timetableService: TimetableService) {}

  @Post()
  create(@Body() data: any) {
    return this.timetableService.createTimetable(data);
  }

  @Get('course/:courseId')
  getCourseTimetable(@Param('courseId') courseId: string) {
    return this.timetableService.getTimetable(courseId);
  }
}
