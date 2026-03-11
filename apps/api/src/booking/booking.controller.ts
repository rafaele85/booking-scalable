  import { Controller, Post, Body, Get } from '@nestjs/common';
  import { CommandBus } from '@nestjs/cqrs';
  import { CreateRoomCommand } from './commands/create-room.command';
  import { CreateReservationCommand } from './commands/create-reservation.command';
  import { EventType } from '@booking/shared';
  import { EventStoreRepository } from '../event-store/event-store.repository';

  @Controller('booking')
  export class BookingController {
    constructor(
      private readonly commandBus: CommandBus,
      private readonly eventStore: EventStoreRepository,
    ) {}

    @Get('rooms')
    async listRooms() {
      console.log('---listRooms')
      const events = await this.eventStore.loadAll();
      const rooms = new Map<string, { roomId: string; name: string; maxOccupancy: number }>();
      for (const event of events) {
        if (event.eventType === EventType.RoomCreated) {
          const p = event.payload;
          rooms.set(p.roomId, { roomId: p.roomId, name: p.name, maxOccupancy: p.maxOccupancy });
        }
      }
      return [...rooms.values()];
    };

    @Post('rooms')
    async createRoom (@Body() body: { name: string; maxOccupancy: number }) {
      await this.commandBus.execute(new CreateRoomCommand(body.name, body.maxOccupancy));
      return { ok: true };
    };

    @Post('reservations')
    async createReservation (@Body() body: { roomId: string; reservationId: string; checkIn: string; checkOut: string }) {
      await this.commandBus.execute(new CreateReservationCommand(body.roomId, body.reservationId, body.checkIn, body.checkOut));
      return { ok: true };
    };
  }