import { Module } from '@nestjs/common';
import { SuppliesService } from './supplies.service';
import { SuppliesController } from './supplies.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicationSupply } from '../entities/medication-supply.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MedicationSupply])],
  controllers: [SuppliesController],
  providers: [SuppliesService],
})
export class SuppliesModule {}