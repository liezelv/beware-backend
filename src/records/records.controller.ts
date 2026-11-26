import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RecordsService } from './records.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('records')
export class RecordsController {
  constructor(private readonly recordsService: RecordsService) {}
  @Post() create(@Body() body: any) { return this.recordsService.create(body); }
  @Get() findAll() { return this.recordsService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.recordsService.findOne(+id); }
  @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.recordsService.update(+id, body); }
  @Delete(':id') remove(@Param('id') id: string) { return this.recordsService.remove(+id); }
}