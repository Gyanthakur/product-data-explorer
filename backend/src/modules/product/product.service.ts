
// import { Injectable } from '@nestjs/common';
// import { PrismaService } from '../../prisma.service';

// @Injectable()
// export class ProductService {
//   constructor(private prisma: PrismaService) {}

//   async getAll() {
//     return this.prisma.product.findMany({
//       include: { detail: true, reviews: true, category: true },
//     });
//   }

//   async getById(id: number) {
//     return this.prisma.product.findUnique({
//       where: { id },
//       include: { detail: true, reviews: true, category: true },
//     });
//   }
// }

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    const products = await this.prisma.product.findMany({
      include: {
        detail: true,
        reviews: true,
        category: true,
      },
    });

    // flatten detail fields (description, isbn) into main response
    return products.map((p) => ({
      id: p.id,
      sourceId: p.sourceId,
      sourceUrl: p.sourceUrl,
      title: p.title,
      author: p.author,
      price: p.price,
      currency: p.currency,
      imageUrl: p.imageUrl,
      // isbn: p.detail?.specs?.isbn || null, // if you store isbn in specs JSON
      description: p.detail?.description || null,
      lastScrapedAt: p.lastScrapedAt,
      category: p.category,
      reviews: p.reviews,
    }));
  }

  async getById(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        detail: true,
        reviews: true,
        category: true,
      },
    });

    if (!product) return null;

    return {
      id: product.id,
      sourceId: product.sourceId,
      sourceUrl: product.sourceUrl,
      title: product.title,
      author: product.author,
      price: product.price,
      currency: product.currency,
      imageUrl: product.imageUrl,
      // isbn: product.detail?.specs?.isbn || null,
      description: product.detail?.description || null,
      lastScrapedAt: product.lastScrapedAt,
      category: product.category,
      reviews: product.reviews,
    };
  }
}
