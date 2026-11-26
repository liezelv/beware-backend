import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { MedicationsService } from './medications.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt')) 
@Controller('medications')
export class MedicationsController {
  constructor(private readonly medicationsService: MedicationsService) {}

  // FIX: Added ': any' to req
  @Post()
  create(@Body() body: any, @Request() req: any) {
    return this.medicationsService.create(body, req.user.userId);
  }

  @Get()
  findAll(@Request() req: any) {
    return this.medicationsService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: any) {
    return this.medicationsService.findOne(+id, req.user.userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any, @Request() req: any) {
    return this.medicationsService.update(+id, body, req.user.userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: any) {
    return this.medicationsService.remove(+id, req.user.userId);
  }
}