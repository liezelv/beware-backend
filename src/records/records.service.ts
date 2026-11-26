import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicationRecord } from '../entities/medication-record.entity';

@Injectable()
export class RecordsService {
  constructor(
    @InjectRepository(MedicationRecord)
    private recordRepository: Repository<MedicationRecord>,
  ) {}
  async create(createDto: any) { return this.recordRepository.save(createDto); }
  async findAll() { return this.recordRepository.find(); }
  async findOne(id: number) { return this.recordRepository.findOneBy({ RecordID: id }); }
  async update(id: number, updateDto: any) {
    await this.recordRepository.update(id, updateDto);
    return this.findOne(id);
  }
  async remove(id: number) { return this.recordRepository.delete(id); }
}