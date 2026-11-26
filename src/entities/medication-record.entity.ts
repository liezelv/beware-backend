import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { MedicationSchedule } from './medication-schedule.entity';

@Entity('medication_records')
export class MedicationRecord {
  @PrimaryGeneratedColumn()
  RecordID: number;

  @Column()
  ScheduleID: number;

  @Column({ type: 'datetime', nullable: true })
  TakenAt: Date;

  @Column({ length: 10 })
  Status: string; // 'Taken' or 'Missed'

  @Column({ length: 255, nullable: true })
  Notes: string;

  @ManyToOne(() => MedicationSchedule, schedule => schedule.records)
  @JoinColumn({ name: 'ScheduleID' })
  schedule: MedicationSchedule;
}