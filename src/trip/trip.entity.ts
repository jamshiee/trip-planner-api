import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { TripDailyForecastEntity } from './trip-daily-forecast.entity';

@Entity('trip')
export class TripEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'city_name', type: 'varchar' })
  cityName: string;

  @Column({ name: 'start_date', type: 'date' })
  startDate: Date;

  @Column({ name: 'total_days', type: 'int' })
  totalDays: number;

  @Column({ name: 'latitude', type: 'float' })  
  latitude: number;

  @Column({ name: 'longitude', type: 'float' })
  longitude: number;

  @Column({ name: 'end_date', type: 'date' })
  endDate: Date;

  @Column({ name: 'packability_score', type: 'float' })
  packabilityScore: number;

  @Column({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  //   relationships
  @OneToMany(
    () => TripDailyForecastEntity,
    (dailyForecast) => dailyForecast.trip,
  )
  dailyForecasts: TripDailyForecastEntity[];
}
