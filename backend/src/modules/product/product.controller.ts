// // // import { Controller, Get, Param, Query, Post, Body } from '@nestjs/common';
// // // import { ProductService } from './product.service';
// // // import { TriggerScrapeDto } from '../scrape/dto/trigger-scrape.dto';

// // // @Controller('api/products')
// // // export class ProductController {
// // //   constructor(private readonly productService: ProductService) {}

// // //   @Get()
// // //   async list(@Query('page') page = '1', @Query('limit') limit = '24', @Query('category') category?: string) {
// // //     return this.productService.list({ page: Number(page), limit: Number(limit), category });
// // //   }

// // //   @Get(':id')
// // //   async get(@Param('id') id: string) {
// // //     return this.productService.getById(Number(id));
// // //   }

// // //   @Post('trigger-scrape')
// // //   async trigger(@Body() dto: TriggerScrapeDto) {
// // //     return this.productService.triggerScrape(dto);
// // //   }
// // // }

// // import { Controller, Get, Param } from '@nestjs/common';
// // import { ProductService } from './product.service';

// // @Controller('api/products')
// // export class ProductController {
// //   constructor(private readonly productService: ProductService) {}

// //   @Get()
// //   async list() {
// //     return this.productService.findAll();
// //   }

// //   @Get(':id')
// //   async get(@Param('id') id: string) {
// //     return this.productService.findOne(Number(id));
// //   }
// // }

// // products.controller.ts
// import { Controller, Get } from '@nestjs/common';
// import { PrismaService } from '../../prisma.service';

// @Controller('api/products')
// export class ProductsController {
//   constructor(private readonly prisma: PrismaService) {}

//   @Get()
//   async list() {
//     return this.prisma.product.findMany({
//       include: {
//         category: true,
//         // details: true,
//       },
//     });
//   }
// }

import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('api/products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async list() {
    return this.productService.getAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.productService.getById(Number(id));
  }
}
