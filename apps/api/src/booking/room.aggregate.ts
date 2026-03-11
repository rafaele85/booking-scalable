import { AggregateRoot } from '../event-store/aggregate-root';
import { DomainEvent, EventType } from '@booking/shared';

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

  private findReservation = (reservationId: string): Reservation | undefined => {
    return this.reservations.find((r) => r.reservationId === reservationId);
  }

  protected apply = (event: DomainEvent): void => {
    
    switch (event.eventType) {      
      case EventType.RoomCreated: {
        const p = event.payload;
        this.id = p.roomId;
        this.name = p.name;
        this.maxOccupancy = p.maxOccupancy;
        break;
      }
      case EventType.ReservationCreated: {
        const p = event.payload;
        this.reservations.push({ ...p, cancelled: false, checkedIn: false, checkedOut: false });
        break;
      }
      case EventType.ReservationCancelled: {
        const p = event.payload;
        const res = this.findReservation(p.reservationId);
        if (res) {
          res.cancelled = true;
        }
        break;
      }
      case EventType.CheckedIn: {
        const p = event.payload;
        const res = this.findReservation(p.reservationId);
        if (res) { res.checkedIn = true; }
        break;
      }
      case EventType.CheckedOut: {
        const p = event.payload;
        const res = this.findReservation(p.reservationId);
        if (res) { res.checkedOut = true; }
        break;
      }
      case EventType.CheckedIn: {
        const p = event.payload;
        const res = this.findReservation(p.reservationId);
        if (res) { res.checkedIn = true; }
        break;
      }
      case EventType.CheckedOut: {
        const p = event.payload;
        const res = this.findReservation(p.reservationId);
        if (res) { res.checkedOut = true; }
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

  checkIn = (reservationId: string): void => {
    const res = this.reservations.find((r) => r.reservationId === reservationId);
    if (!res || res.cancelled) {
      throw new Error(`Reservation ${reservationId} not found or cancelled`);
    }
    if (res.checkedIn) {
      throw new Error(`Reservation ${reservationId} already checked in`);
    }
    this.raise({ eventType: EventType.CheckedIn, payload: { reservationId } });
  };

  checkOut = (reservationId: string): void => {
    const res = this.reservations.find((r) => r.reservationId === reservationId);
    if (!res || !res.checkedIn) {
      throw new Error(`Reservation ${reservationId} not checked in`);
    }
    if (res.checkedOut) {
      throw new Error(`Reservation ${reservationId} already checked out`);
    }
    this.raise({ eventType: EventType.CheckedOut, payload: { reservationId } });
  };

  createReservation = (reservationId: string, checkIn: string, checkOut: string): void => {
    const hasOverlap = this.reservations.some(
      (r) => !r.cancelled && checkIn < r.checkOut && checkOut > r.checkIn,
    );
    if (hasOverlap) {
      throw new Error(`Room ${this.id} is not available for ${checkIn} to ${checkOut}`);
    }
    this.raise({
      eventType: EventType.ReservationCreated,
      payload: { reservationId, checkIn, checkOut },
    });
  };
}