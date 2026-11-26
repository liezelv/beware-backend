import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { Medication } from './medication.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  UserID: number;

  @Column({ length: 50 })
  FirstName: string;

  @Column({ length: 50, nullable: true })
  MiddleName: string;

  @Column({ length: 50 })
  LastName: string;

  @Column({ length: 150, unique: true })
  Email: string;

  @Column({ length: 255 })
  PasswordHash: string;

  @Column({ length: 20, default: 'User' })
  Role: string;

  @CreateDateColumn()
  CreatedAt: Date;

  @OneToMany(() => Medication, medication => medication.user)
  medications: Medication[];
}