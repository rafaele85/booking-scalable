export class CancelReservationCommand {
  constructor(
    public readonly roomId: string,
    public readonly reservationId: string,
  ) {}
}