import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { Medication } from './medication.entity';

@Entity('medication_supplies')
export class MedicationSupply {
  @PrimaryColumn()
  MedicationID: number;

  @Column({ default: 0 })
  QuantityAvailable: number;

  @Column({ default: 5 })
  LowStockThreshold: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  LastUpdated: Date;

  @OneToOne(() => Medication, medication => medication.supply)
  @JoinColumn({ name: 'MedicationID' })
  medication: Medication;
}