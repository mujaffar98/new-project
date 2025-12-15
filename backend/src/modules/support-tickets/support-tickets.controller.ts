import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SupportTicketsService } from './support-tickets.service';

@ApiTags('Support')
@Controller('support-tickets')
export class SupportTicketsController {
  constructor(private readonly supportTicketsService: SupportTicketsService) {}

  @Post()
  create(@Body() data: any) {
    return this.supportTicketsService.createTicket(data);
  }

  @Get('user/:userId')
  getUserTickets(@Param('userId') userId: string) {
    return this.supportTicketsService.getTickets(userId);
  }
}
