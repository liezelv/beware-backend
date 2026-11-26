import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicationSupply } from '../entities/medication-supply.entity';

@Injectable()
export class SuppliesService {
  constructor(
    @InjectRepository(MedicationSupply)
    private supplyRepository: Repository<MedicationSupply>,
  ) {}
  async create(createDto: any) { return this.supplyRepository.save(createDto); }
  async findAll() { return this.supplyRepository.find(); }
  async findOne(id: number) { return this.supplyRepository.findOneBy({ MedicationID: id }); }
  async update(id: number, updateDto: any) {
    await this.supplyRepository.update(id, updateDto);
    return this.findOne(id);
  }
  async remove(id: number) { return this.supplyRepository.delete(id); }
}