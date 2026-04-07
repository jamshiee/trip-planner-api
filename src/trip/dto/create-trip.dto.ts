import { IsDateString, IsNumber, IsString } from 'class-validator';

export class CreateTripDto {
  @IsString()
  city: string;

  @IsDateString()
  startDate: string;

  @IsNumber()
  days: number;
}
