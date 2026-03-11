import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEntity } from './event.entity';
import { DomainEvent } from '@booking/shared';

@Injectable()
export class EventStoreRepository {
  constructor(
    @InjectRepository(EventEntity, 'write')
    private readonly repo: Repository<EventEntity>,
  ) {}

  load = async (streamId: string): Promise<DomainEvent[]> => {
    return this.repo.find({
      where: { streamId },
      order: { version: 'ASC' },
    }) as Promise<DomainEvent[]>;
  };

  append = async (
    streamId: string,
    expectedVersion: number,
    events: { eventType: string; payload: Record<string, unknown> }[],
  ): Promise<void> => {
    const entities = events.map((e, i) =>
      this.repo.create({
        streamId,
        eventType: e.eventType,
        payload: e.payload,
        version: expectedVersion + i + 1,
      }),
    );

    try {
      await this.repo.insert(entities);
    } catch (err: unknown) {
      if (err instanceof Error && err.message.includes('duplicate key')) {
        throw new Error(`Concurrency conflict on stream ${streamId} at version ${expectedVersion}`);
      }
      throw err;
    }
  };

  loadAll = (): Promise<DomainEvent[]> => {
    return this.repo.find({ order: { timestamp: 'ASC' } }) as Promise<DomainEvent[]>;
  };
}