import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { SuppliesService } from './supplies.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('supplies')
export class SuppliesController {
  constructor(private readonly suppliesService: SuppliesService) {}
  @Post() create(@Body() body: any) { return this.suppliesService.create(body); }
  @Get() findAll() { return this.suppliesService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.suppliesService.findOne(+id); }
  @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.suppliesService.update(+id, body); }
  @Delete(':id') remove(@Param('id') id: string) { return this.suppliesService.remove(+id); }
}