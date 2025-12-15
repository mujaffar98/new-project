import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AssignmentsService } from './assignments.service';

@ApiTags('Assignments')
@Controller('assignments')
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Post()
  create(@Body() data: any) {
    return this.assignmentsService.createAssignment(data);
  }

  @Get('course/:courseId')
  getCourseAssignments(@Param('courseId') courseId: string) {
    return this.assignmentsService.getAssignments(courseId);
  }
}
