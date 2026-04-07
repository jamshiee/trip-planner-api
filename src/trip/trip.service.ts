import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateTripDto } from './dto/create-trip.dto';
import { TripEntity } from './trip.entity';
import { TripDailyForecastEntity } from './trip-daily-forecast.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TripService {
  constructor(
    @InjectRepository(TripEntity)
    private readonly tripRepository: Repository<TripEntity>,
    @InjectRepository(TripDailyForecastEntity)
    private readonly tripDailyForecastRepository: Repository<TripDailyForecastEntity>,
  ) {}

  async createTrip(createTripDto: CreateTripDto): Promise<any> {
    const { city, startDate, days } = createTripDto;

    const startDateFormatted = new Date(startDate);

    const geoCodingApi = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

    const geoCodingData = await fetch(geoCodingApi).then((res) => {
      return res.json();
    });

    if (!geoCodingData) {
      throw new BadRequestException('Failed to fetch geoLocation data');
    }

    if (!geoCodingData.results || geoCodingData.results.length === 0) {
      // status code 400
      throw new BadRequestException(
        'Failed to fetch the cordinates of the inputted city',
      );
    }

    const { latitude, longitude } = geoCodingData.results[0];

    const endDate = new Date(startDateFormatted);
    endDate.setDate(endDate.getDate() + days);

    const weatherForecast = await this.getWeaterForecast(
      latitude,
      longitude,
      startDateFormatted,
      endDate,
    );

    let favourableDays = 0;
    weatherForecast.forEach((day) => {
      if (this.isFavourableDay(day.maxTemp, day.precipitation)) {
        favourableDays++;
      }
    });

    const packabilityScore = (favourableDays / days) * 100;

    const trip = new TripEntity();
    trip.cityName = city;
    trip.startDate = startDateFormatted;
    trip.totalDays = days;
    trip.latitude = latitude;
    trip.longitude = longitude;
    trip.endDate = endDate;
    trip.packabilityScore = packabilityScore;
    trip.createdAt = new Date();
    trip.updatedAt = new Date();

    const savedTrip = await this.tripRepository.save(trip);

    if (!savedTrip) {
      throw new BadRequestException('Failed to save trip');
    }

    const tripDailyForecasts = weatherForecast.map((day) => {
      const tripDailyForecast = new TripDailyForecastEntity();
      tripDailyForecast.tripId = savedTrip.id;
      tripDailyForecast.date = new Date(day.date);
      tripDailyForecast.maxTemperature = day.maxTemp;
      tripDailyForecast.precipitation = day.precipitation;
      tripDailyForecast.createdAt = new Date();
      tripDailyForecast.updatedAt = new Date();
      return tripDailyForecast;
    });

    const savedTripDailyForecasts =
      await this.tripDailyForecastRepository.save(tripDailyForecasts);

    if (!savedTripDailyForecasts) {
      throw new BadRequestException('Failed to save trip daily forecasts');
    }

    return savedTrip;
  }

  async getTripSummary(id: number) {
    const trip = await this.tripRepository.findOne({
      where: { id },
      relations: ['dailyForecasts'],
    });
    if (!trip) {
      throw new BadRequestException('Trip not found');
    }
    return trip;
  }

  async getTripForecast(id: number): Promise<TripDailyForecastEntity[]> {
    const tripDailyForecasts = await this.tripDailyForecastRepository.find({
      where: { tripId: id },
    });
    return tripDailyForecasts;
  }

  //   Helper Methods

  async getWeaterForecast(
    lat: number,
    long: number,
    startDate: Date,
    endDate: Date,
  ): Promise<{ date: Date; maxTemp: number; precipitation: number }[]> {
    const startDateString = startDate.toISOString().split('T')[0];
    const endDateString = endDate.toISOString().split('T')[0];

    const weatherApi = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&daily=temperature_2m_max,precipitation_sum&start_date=${startDateString}&end_date=${endDateString}&timezone=auto`;

    const weatherData = await fetch(weatherApi).then((res) => {
      return res.json();
    });

    if (!weatherData.daily) {
      // status code 400
      throw new BadRequestException('Failed to fetch weather data');
    }

    const dailyForecasts = weatherData.daily.temperature_2m_max.map(
      (temp: number, index: number) => {
        return {
          date: new Date(startDate).setDate(
            new Date(startDate).getDate() + index,
          ),
          maxTemp: temp,
          precipitation: weatherData.daily.precipitation_sum[index],
        };
      },
    );

    return dailyForecasts;
  }

  private isFavourableDay(temp: number, precipitation: number): boolean {
    const isTempFavourable = temp >= 15 && temp <= 35;
    const isPrecipitationFavourable = precipitation <= 5;

    return isTempFavourable && isPrecipitationFavourable;
  }
}
