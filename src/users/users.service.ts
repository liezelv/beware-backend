import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // FIX: Changed return type to Promise<User | null>
  async findOneByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { Email: email } });
  }

  async create(userData: any): Promise<User> {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(userData.password, salt);
    
    const newUser = this.usersRepository.create({
      FirstName: userData.FirstName,
      LastName: userData.LastName,
      Email: userData.Email,
      PasswordHash: hash,
      Role: 'User',
    });
    return this.usersRepository.save(newUser);
  }
}