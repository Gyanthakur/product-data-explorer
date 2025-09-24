// import { Module } from '@nestjs/common';
// import { NavigationService } from './navigation.service';
// import { NavigationController } from './navigation.controller';
// import { PrismaService } from '../../prisma.service';
// import { ScrapeService } from '../scrape/scrape.service';

// @Module({
//   controllers: [NavigationController],
//   providers: [NavigationService, PrismaService, ScrapeService],
//   exports: [NavigationService],
// })
// export class NavigationModule {}
import { Module } from '@nestjs/common';
import { NavigationController } from './navigation.controller';
import { NavigationService } from './navigation.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [NavigationController],
  providers: [NavigationService, PrismaService],
})
export class NavigationModule {}
