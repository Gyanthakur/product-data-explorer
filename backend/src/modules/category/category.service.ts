// // // import { Injectable, Logger } from '@nestjs/common';
// // // import { PrismaService } from '../../prisma.service';
// // // import { ScrapeService } from '../scrape/scrape.service';

// // // @Injectable()
// // // export class CategoryService {
// // //   private readonly logger = new Logger(CategoryService.name);
// // //   constructor(private prisma: PrismaService, private scrapeService: ScrapeService) {}

// // //   async list() {
// // //     return this.prisma.category.findMany({ orderBy: { title: 'asc' } });
// // //   }

// // //   async listByNavigationSlug(slug: string) {
// // //     const nav = await this.prisma.navigation.findUnique({ where: { slug } });
// // //     if (!nav) return [];
// // //     return this.prisma.category.findMany({ where: { navigationId: nav.id } });
// // //   }

// // //   async get(id: number) {
// // //     return this.prisma.category.findUnique({ where: { id }, include: { products: true } });
// // //   }

// // //   async triggerScrape(dto: { url: string; type: string }) {
// // //     this.logger.log(`Triggering category scrape for ${dto.url}`);
// // //     return this.scrapeService.enqueue({ url: dto.url, type: dto.type || 'category' });
// // //   }
// // // }

// // import { Injectable } from '@nestjs/common';
// // import { PrismaService } from '../../prisma.service';

// // @Injectable()
// // export class CategoryService {
// //   constructor(private prisma: PrismaService) {}

// //   async getAll() {
// //     return this.prisma.category.findMany({ include: { products: true } });
// //   }
// // }

// // backend/src/modules/category/category.service.ts
// import { Injectable } from '@nestjs/common';
// import { PrismaService } from '../../prisma.service';

// @Injectable()
// export class CategoryService {
//   constructor(private prisma: PrismaService) {}

//   async getAll() {
//     return this.prisma.category.findMany({
//       include: { children: true, parent: true },
//     });
//   }

//   async createMany(items: Array<{ parent?: string; title: string; href: string }>) {
//     for (const item of items) {
//       const slug = item.href.split("/").filter(Boolean).slice(-1)[0];

//       // Find parent if exists
//       let parent = null;
//       if (item.parent) {
//         parent = await this.prisma.category.findFirst({
//           where: { title: item.parent },
//         });
//       }

//       await this.prisma.category.upsert({
//         where: { slug },
//         update: { title: item.title, lastScrapedAt: new Date() },
//         create: {
//           title: item.title,
//           slug,
//           parentId: parent?.id || null,
//           lastScrapedAt: new Date(),
//         },
//       });
      
//     }
//   }
// }


import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.category.findMany({
      include: { children: true, parent: true },
    });
  }

  async createMany(items: Array<{ parent?: string; title: string; href: string }>) {
    // Get the first navigation as fallback
    const navigation = await this.prisma.navigation.findFirst();

    for (const item of items) {
      const slug = item.href.split("/").filter(Boolean).slice(-1)[0];

      // Find parent if exists
      let parent = null;
      if (item.parent) {
        parent = await this.prisma.category.findFirst({
          where: { title: item.parent },
        });
      }

      await this.prisma.category.upsert({
        where: { slug },
        update: { title: item.title, lastScrapedAt: new Date() },
        create: {
          title: item.title,
          slug,
          parentId: parent?.id || null,
          navigationId: navigation?.id || 1, // <-- Added navigationId here
          lastScrapedAt: new Date(),
        },
      });
    }
  }
}
