export type DomainEvent = {
  eventType: string;
  payload: object;
};

export abstract class AggregateRoot {
  private uncommittedEvents: DomainEvent[] = [];
  version = 0;

  protected abstract apply(event: DomainEvent): void;

  protected raise = (event: DomainEvent): void => {
    this.apply(event);
    this.uncommittedEvents.push(event);
    this.version++;
  };

  replayFrom = (events: DomainEvent[]): void => {
    for (const event of events) {
      this.apply(event);
      this.version++;
    }
  };

  getUncommittedEvents = (): DomainEvent[] => {
    return [...this.uncommittedEvents];
  };

  clearUncommittedEvents = (): void => {
    this.uncommittedEvents = [];
  };
}