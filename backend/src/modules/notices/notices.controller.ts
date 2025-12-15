import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { NoticesService } from './notices.service';

@ApiTags('Notices')
@Controller('notices')
export class NoticesController {
  constructor(private readonly noticesService: NoticesService) {}

  @Post()
  create(@Body() data: any) {
    return this.noticesService.createNotice(data);
  }

  @Get()
  getAll() {
    return this.noticesService.getNotices();
  }

  @Get('course/:courseId')
  getCourseNotices(@Param('courseId') courseId: string) {
    return this.noticesService.getNotices(courseId);
  }
}
