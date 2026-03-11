import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateRoomCommand } from './create-room.command';
import { EventStoreRepository } from '../../event-store/event-store.repository';
import { Room } from '../room.aggregate';

@CommandHandler(CreateRoomCommand)
export class CreateRoomHandler implements ICommandHandler<CreateRoomCommand> {
  constructor(private readonly eventStore: EventStoreRepository) {}

  execute = async (command: CreateRoomCommand): Promise<void> => {
    const room = new Room();
    room.create(command.roomId, command.name, command.maxOccupancy);
    await this.eventStore.append(
      command.roomId,
      0,
      room.getUncommittedEvents(),
    );
  };
}