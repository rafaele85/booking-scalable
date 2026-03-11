import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { EventEntity } from './event-store/event.entity';

export const writeDatabaseConfig: TypeOrmModuleOptions = {
  name: 'write',
  type: 'postgres',
  host: 'localhost',
  port: 5433,
  username: 'booking',
  password: 'booking',
  database: 'booking_events',
  synchronize: true,
  entities: [EventEntity],
};