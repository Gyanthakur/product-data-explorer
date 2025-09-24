// // // // import { Controller, Post, Body, Headers, ForbiddenException } from '@nestjs/common';
// // // // import { ScrapeService } from './scrape.service';
// // // // import { TriggerScrapeDto } from './dto/trigger-scrape.dto';

// // // // @Controller('api/scrape')
// // // // export class ScrapeController {
// // // //   constructor(private readonly scrapeService: ScrapeService) {}

// // // //   @Post('trigger')
// // // //   async trigger(@Body() dto: TriggerScrapeDto, @Headers('authorization') auth: string) {
// // // //     // Very simple security: check header against BACKEND_API_KEY or Bearer token
// // // //     const apiKey = process.env.BACKEND_API_KEY;
// // // //     if (apiKey && auth !== `Bearer ${apiKey}`) {
// // // //       throw new ForbiddenException('Invalid API key');
// // // //     }
// // // //     return this.scrapeService.enqueue({ url: dto.url, type: dto.type || 'product' });
// // // //   }
// // // // }


// // // // import { Controller, Post, Body, Headers, UnauthorizedException } from "@nestjs/common";
// // // // import { ScrapeService } from "./scrape.service";

// // // // @Controller("internal/scrape")
// // // // export class ScrapeController {
// // // //   constructor(private readonly scrapeService: ScrapeService) {}

// // // //   private validateKey(apiKey?: string) {
// // // //     if (apiKey !== process.env.BACKEND_API_KEY) {
// // // //       throw new UnauthorizedException("Invalid API key");
// // // //     }
// // // //   }

// // // //   @Post("navigation")
// // // //   async navigation(@Body() body: { items: any[] }, @Headers("authorization") auth: string) {
// // // //     this.validateKey(auth?.replace("Bearer ", ""));
// // // //     return this.scrapeService.saveNavigation(body.items);
// // // //   }

// // // //   @Post("categories")
// // // //   async categories(@Body() body: { items: any[] }, @Headers("authorization") auth: string) {
// // // //     this.validateKey(auth?.replace("Bearer ", ""));
// // // //     return this.scrapeService.saveCategories(body.items);
// // // //   }

// // // //   @Post("products")
// // // //   async products(@Body() body: { items: any[] }, @Headers("authorization") auth: string) {
// // // //     this.validateKey(auth?.replace("Bearer ", ""));
// // // //     return this.scrapeService.saveProducts(body.items);
// // // //   }

// // // //   @Post("product-detail")
// // // //   async productDetail(@Body() body: { product: any }, @Headers("authorization") auth: string) {
// // // //     this.validateKey(auth?.replace("Bearer ", ""));
// // // //     return this.scrapeService.saveProductDetail(body.product);
// // // //   }
// // // // }

// // // import { Controller, Post, Body, Headers } from '@nestjs/common';
// // // import { PrismaService } from '../../prisma.service';

// // // @Controller('internal/scrape')
// // // export class ScrapeController {
// // //   constructor(private readonly prisma: PrismaService) {}

// // //   @Post('products')
// // //   async saveProducts(
// // //     @Body() body: { items: any[] },
// // //     @Headers('authorization') auth: string
// // //   ) {
// // //     if (auth !== `Bearer ${process.env.BACKEND_API_KEY}`) {
// // //       throw new Error('Unauthorized');
// // //     }

// // //     return await this.prisma.product.createMany({
// // //       data: body.items.map((item) => ({
// // //         sourceId: item.sourceId,
// // //         sourceUrl: item.sourceUrl,
// // //         title: item.title,
// // //         author: item.author,
// // //         price: item.price,
// // //         currency: item.currency,
// // //         imageUrl: item.imageUrl,
// // //       })),
// // //       skipDuplicates: true,
// // //     });
// // //   }
// // // }

// // import { Controller, Post, Body, Headers } from "@nestjs/common";
// // import { ScrapeService } from "./scrape.service";

// // @Controller("internal/scrape")
// // export class ScrapeController {
// //   constructor(private readonly scrapeService: ScrapeService) {}

// //   @Post("navigation")
// //   async saveNavigation(@Body() body: any, @Headers("authorization") auth: string) {
// //     return this.scrapeService.saveNavigation(body.items);
// //   }

// //   @Post("categories")
// //   async saveCategories(@Body() body: any, @Headers("authorization") auth: string) {
// //     return this.scrapeService.saveCategories(body.items);
// //   }

// //   @Post("products")
// //   async saveProducts(@Body() body: any, @Headers("authorization") auth: string) {
// //     return this.scrapeService.saveProducts(body.items);
// //   }

// //   @Post("product-detail")
// //   async saveProductDetail(@Body() body: any, @Headers("authorization") auth: string) {
// //     return this.scrapeService.saveProductDetail(body.product);
// //   }
// // }


// import { Controller, Post, Body } from '@nestjs/common';
// import { ScrapeService } from './scrape.service';

// @Controller('internal/scrape')
// export class ScrapeController {
//   constructor(private readonly scrapeService: ScrapeService) {}

//   @Post('navigation')
//   async saveNavigation(@Body() body: any) {
//     return this.scrapeService.saveNavigation(body.items);
//   }

//   @Post('categories')
//   async saveCategories(@Body() body: any) {
//     return this.scrapeService.saveCategories(body.items);
//   }

//   @Post('products')
//   async saveProducts(@Body() body: any) {
//     return this.scrapeService.saveProducts(body.items);
//   }

//   @Post('product-detail')
//   async saveProductDetail(@Body() body: any) {
//     return this.scrapeService.saveProductDetail(body.product);
//   }
// }



import { Controller, Post, Body } from '@nestjs/common';
import { ScrapeService } from './scrape.service';

@Controller('internal/scrape')
export class ScrapeController {
  constructor(private readonly scrapeService: ScrapeService) {}

  @Post('navigation')
  async saveNavigation(@Body() body: any) {
    return this.scrapeService.saveNavigation(body.items);
  }

  @Post('categories')
  async saveCategories(@Body() body: any) {
    return this.scrapeService.saveCategories(body.items);
  }

  @Post('products')
  async saveProducts(@Body() body: any) {
    return this.scrapeService.saveProducts(body.items);
  }

  

  @Post('product-detail')
  async saveProductDetail(@Body() body: any) {
    return this.scrapeService.saveProductDetail(body.product);
  }

  // ✅ New endpoint to scrape a category's product list
  @Post('product-list')
  async scrapeProductList(@Body('url') url: string) {
    return this.scrapeService.scrapeProductList(url);
  }
}


