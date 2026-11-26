import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}
  @Post() create(@Body() body: any) { return this.alertsService.create(body); }
  @Get() findAll() { return this.alertsService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.alertsService.findOne(+id); }
  @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.alertsService.update(+id, body); }
  @Delete(':id') remove(@Param('id') id: string) { return this.alertsService.remove(+id); }
}