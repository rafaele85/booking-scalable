import { AggregateRoot, DomainEvent } from '../event-store/aggregate-root';
import { EventType } from '@booking/shared';

type Reservation = {
  reservationId: string;
  checkIn: string;
  checkOut: string;
  cancelled: boolean;
};

export class Room extends AggregateRoot {
  id: string = '';
  name: string = '';
  maxOccupancy: number = 0;
  reservations: Reservation[] = [];

  protected apply = (event: DomainEvent): void => {
    switch (event.eventType) {
      case EventType.RoomCreated: {
        const p = event.payload as { roomId: string; name: string; maxOccupancy: number };
        this.id = p.roomId;
        this.name = p.name;
        this.maxOccupancy = p.maxOccupancy;
        break;
      }
    }
  };
}