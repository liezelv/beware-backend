import { Module } from '@nestjs/common';
import { SchedulesService } from './schedules.service';
import { SchedulesController } from './schedules.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicationSchedule } from '../entities/medication-schedule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MedicationSchedule])],
  controllers: [SchedulesController],
  providers: [SchedulesService],
})
export class SchedulesModule {}