import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesModule } from './employees/employees.module';
import { Employee } from './employees/employee.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'employees.db',
      entities: [Employee],
      synchronize: true,
    }),
    EmployeesModule,
  ],
})
export class AppModule {}
