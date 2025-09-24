import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class HistoryService {
  constructor(private prisma: PrismaService) {}

  async save({ userId, sessionId, pathJson }: { userId?: string; sessionId: string; pathJson: any }) {
    return this.prisma.viewHistory.create({
      data: {
        userId: userId || null,
        sessionId,
        pathJson,
      },
    });
  }
}
