import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { NotesService } from './notes.service';

@ApiTags('Notes')
@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  create(@Body() data: any) {
    return this.notesService.createNote(data);
  }

  @Get('subject/:subjectId')
  getSubjectNotes(@Param('subjectId') subjectId: string) {
    return this.notesService.getNotes(subjectId);
  }
}
