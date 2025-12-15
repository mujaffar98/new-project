import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditLogsService } from './audit-logs.service';

@ApiTags('Audit')
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Post()
  create(@Body() data: any) {
    return this.auditLogsService.createLog(data);
  }

  @Get('user/:userId')
  getUserLogs(@Param('userId') userId: string) {
    return this.auditLogsService.getLogs(userId);
  }
}
