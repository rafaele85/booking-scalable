export class CreateReservationCommand {
  constructor(
    public readonly roomId: string,
    public readonly reservationId: string,
    public readonly checkIn: string,
    public readonly checkOut: string,
  ) {}
}