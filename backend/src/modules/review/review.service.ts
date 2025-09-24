// import { Injectable } from '@nestjs/common';
// import { PrismaService } from '../../prisma.service';

// @Injectable()
// export class ReviewService {
//   constructor(private prisma: PrismaService) {}

//   async create({ productId, author, rating, text }: any) {
//     return this.prisma.review.create({
//       data: {
//         productId,
//         author,
//         rating,
//         text,
//       },
//     });
//   }

//   async list(productId?: number) {
//     const where = productId ? { productId } : {};
//     return this.prisma.review.findMany({ where, orderBy: { createdAt: 'desc' } });
//   }
// }

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class ReviewService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.review.findMany({ include: { product: true } });
  }
}
