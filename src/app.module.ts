import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { MedicationsModule } from './medications/medications.module';
import { SchedulesModule } from './schedules/schedules.module';
import { SuppliesModule } from './supplies/supplies.module';
import { RecordsModule } from './records/records.module';
import { AlertsModule } from './alerts/alerts.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '', 
      database: 'beware_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, 
    }),
    AuthModule,
    UsersModule,
    MedicationsModule,
    SchedulesModule,  // <-- ADDED
    SuppliesModule,   // <-- ADDED
    RecordsModule,    // <-- ADDED
    AlertsModule,     // <-- ADDED
  ],
})
export class AppModule {}