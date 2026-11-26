import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicationSchedule } from '../entities/medication-schedule.entity';

@Injectable()
export class SchedulesService {
  constructor(
    @InjectRepository(MedicationSchedule)
    private scheduleRepository: Repository<MedicationSchedule>,
  ) {}

  async create(createDto: any) { return this.scheduleRepository.save(createDto); }
  async findAll() { return this.scheduleRepository.find(); }
  async findOne(id: number) { return this.scheduleRepository.findOneBy({ ScheduleID: id }); }
  async update(id: number, updateDto: any) {
    await this.scheduleRepository.update(id, updateDto);
    return this.findOne(id);
  }
  async remove(id: number) { return this.scheduleRepository.delete(id); }
}