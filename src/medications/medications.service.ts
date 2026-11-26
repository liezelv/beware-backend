import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medication } from '../entities/medication.entity';

@Injectable()
export class MedicationsService {
  constructor(
    @InjectRepository(Medication)
    private medicationRepository: Repository<Medication>,
  ) {}

  async create(createDto: any, userId: number) {
    const medication = this.medicationRepository.create({
      ...createDto,
      UserID: userId,
    });
    return this.medicationRepository.save(medication);
  }

  async findAll(userId: number) {
    return this.medicationRepository.find({ where: { UserID: userId } });
  }

  async findOne(id: number, userId: number) {
    const med = await this.medicationRepository.findOne({ where: { MedicationID: id, UserID: userId } });
    if (!med) throw new NotFoundException('Medication not found');
    return med;
  }

  async update(id: number, updateDto: any, userId: number) {
    await this.findOne(id, userId); 
    await this.medicationRepository.update(id, updateDto);
    return this.findOne(id, userId);
  }

  async remove(id: number, userId: number) {
    const med = await this.findOne(id, userId);
    return this.medicationRepository.remove(med);
  }
}