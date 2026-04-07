import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TripService } from './trip.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { TripEntity } from './trip.entity';
import { TripDailyForecastEntity } from './trip-daily-forecast.entity';

@Controller('trip')
export class TripController {
  constructor(private readonly tripService: TripService) {}

  @Post()
  async createTrip(@Body() createTripDto: CreateTripDto): Promise<TripEntity> {
    return this.tripService.createTrip(createTripDto);
  }

  @Get(':id')
  async getTripSummary(@Param('id') id: number): Promise<TripEntity> {
    return this.tripService.getTripSummary(id);
  }

  @Get(':id/forecast')
  async getTripForecast(@Param('id') id: number): Promise<TripDailyForecastEntity[]> {
    return this.tripService.getTripForecast(id);
  }
}