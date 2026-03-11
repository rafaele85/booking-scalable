import { AggregateRoot, DomainEvent } from '../event-store/aggregate-root';
import { EventType } from '@booking/shared';

type Reservation = {
  reservationId: string;
  checkIn: string;
  checkOut: string;
  cancelled: boolean;
  checkedIn: boolean;
  checkedOut: boolean;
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
      case EventType.ReservationCreated: {
        const p = event.payload as { reservationId: string; checkIn: string; checkOut: string };
        this.reservations.push({ ...p, cancelled: false, checkedIn: false, checkedOut: false });
        break;
      }
      case EventType.ReservationCancelled: {
        const p = event.payload as { reservationId: string };
        const res = this.reservations.find((r) => r.reservationId === p.reservationId);
        if (res) {
          res.cancelled = true;
        }
        break;
      }
      case EventType.CheckedIn: {
        const p = event.payload as { reservationId: string };
        const res = this.reservations.find((r) => r.reservationId === p.reservationId);
        if (res) { (res as Reservation & { checkedIn?: boolean }).checkedIn = true; }
        break;
      }
      case EventType.CheckedOut: {
        const p = event.payload as { reservationId: string };
        const res = this.reservations.find((r) => r.reservationId === p.reservationId);
        if (res) { (res as Reservation & { checkedOut?: boolean }).checkedOut = true; }
        break;
      }
    }    
  };

  create = (roomId: string, name: string, maxOccupancy: number): void => {
    this.raise({ eventType: EventType.RoomCreated, payload: { roomId, name, maxOccupancy } });
  };

  cancelReservation = (reservationId: string): void => {
    const res = this.reservations.find((r) => r.reservationId === reservationId);
    if (!res || res.cancelled) {
      throw new Error(`Reservation ${reservationId} not found or already cancelled`);
    }
    this.raise({ eventType: EventType.ReservationCancelled, payload: { reservationId } });
  };
}