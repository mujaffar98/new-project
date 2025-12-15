import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EventsService } from './events.service';

@ApiTags('Events')
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  create(@Body() data: any) {
    return this.eventsService.createEvent(data);
  }

  @Get()
  getAll() {
    return this.eventsService.getEvents();
  }

  @Get('course/:courseId')
  getCourseEvents(@Param('courseId') courseId: string) {
    return this.eventsService.getEvents(courseId);
  }
}
