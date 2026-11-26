import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alert } from '../entities/alert.entity';

@Injectable()
export class AlertsService {
  constructor(
    @InjectRepository(Alert)
    private alertRepository: Repository<Alert>,
  ) {}
  async create(createDto: any) { return this.alertRepository.save(createDto); }
  async findAll() { return this.alertRepository.find(); }
  async findOne(id: number) { return this.alertRepository.findOneBy({ AlertID: id }); }
  async update(id: number, updateDto: any) {
    await this.alertRepository.update(id, updateDto);
    return this.findOne(id);
  }
  async remove(id: number) { return this.alertRepository.delete(id); }
}