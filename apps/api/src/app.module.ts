import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { writeDatabaseConfig } from './write-database.config';
import { readDatabaseConfig } from './read-database.config';
import { EventStoreModule } from './event-store/event-store.module';
import { BookingModule } from './booking/booking.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(writeDatabaseConfig),
    TypeOrmModule.forRoot(readDatabaseConfig),
    EventStoreModule,
    BookingModule,
  ],
})
export class AppModule {}