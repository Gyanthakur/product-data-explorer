// // import { Controller, Get, Query, Param, Post, Body } from '@nestjs/common';
// // import { CategoryService } from './category.service';
// // import { TriggerScrapeDto } from '../scrape/dto/trigger-scrape.dto';

// // @Controller('api/categories')
// // export class CategoryController {
// //   constructor(private readonly categoryService: CategoryService) {}

// //   @Get()
// //   async list(@Query('slug') slug?: string) {
// //     if (slug) return this.categoryService.listByNavigationSlug(slug);
// //     return this.categoryService.list();
// //   }

// //   @Get('by-id/:id')
// //   async get(@Param('id') id: string) {
// //     return this.categoryService.get(Number(id));
// //   }

// //   @Post('trigger-scrape')
// //   async trigger(@Body() dto: TriggerScrapeDto) {
// //     return this.categoryService.triggerScrape(dto);
// //   }
// // }

// import { Controller, Get } from '@nestjs/common';
// import { CategoryService } from './category.service';

// @Controller('api/categories')
// export class CategoryController {
//   constructor(private readonly categoryService: CategoryService) {}

//   @Get()
//   async list() {
//     return this.categoryService.getAll();
//   }
// }


import { Controller, Get, Param } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Controller('api/categories')
export class CategoryController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async list() {
    return this.prisma.category.findMany({
      include: { children: true, parent: true },
    });
  }

  // ✅ New endpoint to get products for a specific category
  @Get(':slug/products')
  async getProducts(@Param('slug') slug: string) {
    const category = await this.prisma.category.findUnique({
      where: { slug },
    });

    if (!category) return [];

    return this.prisma.product.findMany({
      where: { categoryId: category.id },
    });
  }
}
