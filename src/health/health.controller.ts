import { Controller, Get } from '@nestjs/common';

@Controller('status')
export class HealthController {
  @Get()
  healthCheck() {
    return { status: 'running' };
  }
}
