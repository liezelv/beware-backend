import { Module } from '@nestjs/common';
import { RecordsService } from './records.service';
import { RecordsController } from './records.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicationRecord } from '../entities/medication-record.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MedicationRecord])],
  controllers: [RecordsController],
  providers: [RecordsService],
})
export class RecordsModule {}