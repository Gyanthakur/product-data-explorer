// // import { Injectable, Logger } from '@nestjs/common';
// // import { PrismaService } from '../../prisma.service';
// // import { ScrapeService } from '../scrape/scrape.service';

// // @Injectable()
// // export class NavigationService {
// //   private readonly logger = new Logger(NavigationService.name);
// //   constructor(private prisma: PrismaService, private scrapeService: ScrapeService) {}

// //   async list() {
// //     return this.prisma.navigation.findMany({
// //       orderBy: { title: 'asc' },
// //     });
// //   }

// //   async findBySlug(slug: string) {
// //     return this.prisma.navigation.findUnique({
// //       where: { slug },
// //       include: { categories: true },
// //     });
// //   }

// //   async triggerScrape(dto: { url: string; type: string }) {
// //     this.logger.log(`Triggering navigation scrape for ${dto.url}`);
// //     return this.scrapeService.enqueue({ url: dto.url, type: dto.type || 'navigation' });
// //   }
// // }

// import { Injectable } from '@nestjs/common';
// import { PrismaService } from '../../prisma.service';

// @Injectable()
// export class NavigationService {
//   constructor(private prisma: PrismaService) {}

//   async getAll() {
//     return this.prisma.navigation.findMany({
//       orderBy: { title: 'asc' },
//     });
//   }
// }
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class NavigationService {
  constructor(private prisma: PrismaService) {}

  
  async getAll() {
    return this.prisma.navigation.findMany({ include: { categories: true } });
  }
}
