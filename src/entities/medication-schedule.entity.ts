import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Medication } from './medication.entity';
import { MedicationRecord } from './medication-record.entity';

@Entity('medication_schedules')
export class MedicationSchedule {
  @PrimaryGeneratedColumn()
  ScheduleID: number;

  @Column()
  MedicationID: number;

  @Column({ type: 'time' })
  ScheduledTime: string;

  @Column({ length: 50 })
  Frequency: string;

  @Column({ type: 'date' })
  StartDate: Date;

  @Column({ type: 'date', nullable: true })
  EndDate: Date;

  @ManyToOne(() => Medication, medication => medication.schedules)
  @JoinColumn({ name: 'MedicationID' })
  medication: Medication;

  @OneToMany(() => MedicationRecord, record => record.schedule)
  records: MedicationRecord[];
}