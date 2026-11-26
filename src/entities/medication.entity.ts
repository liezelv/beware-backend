import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, OneToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { MedicationSchedule } from './medication-schedule.entity';
import { MedicationSupply } from './medication-supply.entity';
import { Alert } from './alert.entity';

@Entity('medications')
export class Medication {
  @PrimaryGeneratedColumn()
  MedicationID: number;

  @Column()
  UserID: number;

  @Column({ length: 120 })
  MedicationName: string;

  @Column({ length: 100 })
  Dosage: string;

  @Column({ length: 255, nullable: true })
  Instructions: string;

  @Column({ type: 'date' })
  PrescriptionDate: Date;

  @Column({ default: true })
  IsActive: boolean;

  @ManyToOne(() => User, user => user.medications)
  @JoinColumn({ name: 'UserID' })
  user: User;

  @OneToMany(() => MedicationSchedule, schedule => schedule.medication)
  schedules: MedicationSchedule[];

  @OneToOne(() => MedicationSupply, supply => supply.medication)
  supply: MedicationSupply;

  @OneToMany(() => Alert, alert => alert.medication)
  alerts: Alert[];
}