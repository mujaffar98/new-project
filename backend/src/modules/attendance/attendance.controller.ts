import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';

@ApiTags('Attendance')
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  mark(@Body() data: any) {
    return this.attendanceService.markAttendance(data);
  }

  @Get(':courseId/:studentId')
  getAttendance(
    @Param('courseId') courseId: string,
    @Param('studentId') studentId: string,
  ) {
    return this.attendanceService.getAttendance(courseId, studentId);
  }
}
