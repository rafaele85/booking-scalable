import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventEntity } from './event.entity';
import { EventStoreRepository } from './event-store.repository';

@Module({
  imports: [TypeOrmModule.forFeature([EventEntity], 'write')],
  providers: [EventStoreRepository],
  exports: [EventStoreRepository],
})
export class EventStoreModule {}