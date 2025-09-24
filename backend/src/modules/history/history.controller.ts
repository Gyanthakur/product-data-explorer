import { Controller, Post, Body } from '@nestjs/common';
import { HistoryService } from './history.service';

@Controller('api/history')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  @Post()
  async save(@Body() dto: { userId?: string; sessionId: string; pathJson: any }) {
    return this.historyService.save(dto);
  }
}
