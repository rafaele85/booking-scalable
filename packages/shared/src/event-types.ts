export enum EventType {
  RoomCreated = 'RoomCreated',
  ReservationCreated = 'ReservationCreated',
  ReservationCancelled = 'ReservationCancelled',
  CheckedIn = 'CheckedIn',
  CheckedOut = 'CheckedOut',
}

export type RoomCreatedPayload = { roomId: string; name: string; maxOccupancy: number };
export type ReservationCreatedPayload = { reservationId: string; checkIn: string; checkOut: string };
export type ReservationCancelledPayload = { reservationId: string };
export type CheckedInPayload = { reservationId: string };
export type CheckedOutPayload = { reservationId: string };

export type DomainEvent =
  | { eventType: EventType.RoomCreated; payload: RoomCreatedPayload }
  | { eventType: EventType.ReservationCreated; payload: ReservationCreatedPayload }
  | { eventType: EventType.ReservationCancelled; payload: ReservationCancelledPayload }
  | { eventType: EventType.CheckedIn; payload: CheckedInPayload }
  | { eventType: EventType.CheckedOut; payload: CheckedOutPayload };

  