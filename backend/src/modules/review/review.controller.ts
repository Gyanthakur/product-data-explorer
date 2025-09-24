// import { Controller, Post, Body, Get, Query } from '@nestjs/common';
// import { ReviewService } from './review.service';

// @Controller('api/reviews')
// export class ReviewController {
//   constructor(private readonly reviewService: ReviewService) {}

//   @Post()
//   async create(@Body() dto: any) {
//     return this.reviewService.create(dto);
//   }

//   @Get()
//   async list(@Query('productId') productId?: string) {
//     return this.reviewService.list(productId ? Number(productId) : undefined);
//   }
// }

import { Controller, Get } from '@nestjs/common';
import { ReviewService } from './review.service';

@Controller('api/reviews')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Get()
  async list() {
    return this.reviewService.getAll();
  }
}
