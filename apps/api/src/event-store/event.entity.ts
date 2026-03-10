import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index, Unique } from 'typeorm';

@Entity('events')
@Unique(['streamId', 'version'])
export class EventEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column('uuid')
  streamId!: string;

  @Column('varchar')
  eventType!: string;

  @Column('jsonb')
  payload!: Record<string, unknown>;

  @Column('int')
  version!: number;

  @CreateDateColumn()
  timestamp!: Date;
}