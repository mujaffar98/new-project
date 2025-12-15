import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';

import { DepartmentsService } from './departments.service';
import { CreateDepartmentDto, UpdateDepartmentDto, QueryDepartmentsDto } from './dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { UserRole } from '@prisma/client';

@ApiTags('Departments')
@Controller('departments')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new department' })
  @ApiResponse({ status: 201, description: 'Department successfully created' })
  @ApiResponse({ status: 409, description: 'Department with this name or code already exists' })
  async create(@Body() createDepartmentDto: CreateDepartmentDto) {
    return this.departmentsService.create(createDepartmentDto);
  }

  @Get()
  @Public()
  @ApiOperation({ summary: 'Get all departments with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'sortBy', required: false, type: String })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['asc', 'desc'] })
  @ApiResponse({ status: 200, description: 'Departments retrieved successfully' })
  async findAll(@Query() queryDepartmentsDto: QueryDepartmentsDto) {
    return this.departmentsService.findAll(queryDepartmentsDto);
  }

  @Get('by-code/:code')
  @Public()
  @ApiOperation({ summary: 'Get department by code' })
  @ApiResponse({ status: 200, description: 'Department found successfully' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  async findByCode(@Param('code') code: string) {
    return this.departmentsService.findByCode(code);
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get department by ID' })
  @ApiResponse({ status: 200, description: 'Department found successfully' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.departmentsService.findOne(id);
  }

  @Get(':id/statistics')
  @ApiOperation({ summary: 'Get department statistics' })
  @ApiResponse({ status: 200, description: 'Department statistics retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  async getStatistics(@Param('id', ParseUUIDPipe) id: string) {
    return this.departmentsService.getStatistics(id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.FACULTY)
  @ApiOperation({ summary: 'Update department' })
  @ApiResponse({ status: 200, description: 'Department successfully updated' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  @ApiResponse({ status: 409, description: 'Department with this name or code already exists' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateDepartmentDto: UpdateDepartmentDto,
  ) {
    return this.departmentsService.update(id, updateDepartmentDto);
  }

  @Patch(':id/head-of-department')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Set head of department' })
  @ApiResponse({ status: 200, description: 'Head of department successfully set' })
  @ApiResponse({ status: 404, description: 'Department or faculty member not found' })
  async setHeadOfDepartment(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('userId') userId: string,
  ) {
    return this.departmentsService.setHeadOfDepartment(id, userId);
  }

  @Delete(':id/head-of-department')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove head of department' })
  @ApiResponse({ status: 200, description: 'Head of department successfully removed' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  async removeHeadOfDepartment(@Param('id', ParseUUIDPipe) id: string) {
    return this.departmentsService.removeHeadOfDepartment(id);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete department' })
  @ApiResponse({ status: 204, description: 'Department successfully deleted' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  @ApiResponse({ status: 409, description: 'Cannot delete department with active subjects or courses' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.departmentsService.remove(id);
  }
}
