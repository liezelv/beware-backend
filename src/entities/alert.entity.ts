import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Medication } from './medication.entity';

@Entity('alerts')
export class Alert {
  @PrimaryGeneratedColumn()
  AlertID: number;

  @Column()
  MedicationID: number;

  @Column({ length: 30 })
  AlertType: string;

  @Column({ length: 255 })
  Message: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  CreatedAt: Date;

  @Column({ default: false })
  IsRead: boolean;

  @ManyToOne(() => Medication, medication => medication.alerts)
  @JoinColumn({ name: 'MedicationID' })
  medication: Medication;
}