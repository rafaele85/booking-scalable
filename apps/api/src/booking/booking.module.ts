import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { EventStoreModule } from '../event-store/event-store.module';
import { CreateRoomHandler } from './commands/create-room.handler';
import { CreateReservationHandler } from './commands/create-reservation.handler';
import { BookingController } from './booking.controller';

@Module({
  imports: [CqrsModule, EventStoreModule],
  controllers: [BookingController],
  providers: [CreateRoomHandler, CreateReservationHandler],
})
export class BookingModule {}