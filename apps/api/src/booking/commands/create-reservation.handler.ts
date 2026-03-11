import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateReservationCommand } from './create-reservation.command';
import { EventStoreRepository } from '../../event-store/event-store.repository';
import { Room } from '../room.aggregate';

@CommandHandler(CreateReservationCommand)
export class CreateReservationHandler implements ICommandHandler<CreateReservationCommand> {
  constructor(private readonly eventStore: EventStoreRepository) {}

  execute = async (command: CreateReservationCommand): Promise<void> => {
    const events = await this.eventStore.load(command.roomId);
    const room = new Room();
    room.replayFrom(events);
    room.createReservation(command.reservationId, command.checkIn, command.checkOut);
    await this.eventStore.append(
      command.roomId,
      room.version,
      room.getUncommittedEvents(),
    );
  };
}