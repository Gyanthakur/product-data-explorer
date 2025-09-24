// import { Module } from '@nestjs/common';
// import { ScrapeService } from './scrape.service';
// import { ScrapeController } from './scrape.controller';
// import { PrismaService } from '../../prisma.service';

// @Module({
//   controllers: [ScrapeController],
//   providers: [ScrapeService, PrismaService],
//   exports: [ScrapeService],
// })
// export class ScrapeModule {}

import { Module } from '@nestjs/common';
import { ScrapeController } from './scrape.controller';
import { ScrapeService } from './scrape.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [ScrapeController],
  providers: [ScrapeService, PrismaService],
})
export class ScrapeModule {}
