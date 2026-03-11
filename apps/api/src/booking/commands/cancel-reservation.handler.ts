import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CancelReservationCommand } from './cancel-reservation.command';
import { EventStoreRepository } from '../../event-store/event-store.repository';
import { Room } from '../room.aggregate';

@CommandHandler(CancelReservationCommand)
export class CancelReservationHandler implements ICommandHandler<CancelReservationCommand> {
  constructor(private readonly eventStore: EventStoreRepository) {}

  execute = async (command: CancelReservationCommand): Promise<void> => {
    const room = new Room();
    const events = await this.eventStore.load(command.roomId);
    room.replayFrom(events);
    room.cancelReservation(command.reservationId);
    await this.eventStore.append(
      command.roomId,
      room.version,
      room.getUncommittedEvents(),
    );
  };
}