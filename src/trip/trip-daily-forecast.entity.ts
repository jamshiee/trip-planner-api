import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TripEntity } from './trip.entity';

@Entity('trip_daily_forecast')
@Index(['tripId', 'date'], { unique: true })
export class TripDailyForecastEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'trip_id', type: 'int', nullable: false })
  tripId: number;

  @ManyToOne(() => TripEntity, (trip) => trip.dailyForecasts)
  @JoinColumn({ name: 'trip_id' })
  trip: TripEntity;

  @Column({ name: 'date', type: 'date' })
  date: Date;

  @Column({ name: 'max_temperature', type: 'float' })
  maxTemperature: number;

  @Column({ name: 'precipitation', type: 'float' })
  precipitation: number;

  @Column({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;
}
