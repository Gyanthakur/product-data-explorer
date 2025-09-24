// // // import { Injectable, Logger } from '@nestjs/common';
// // // import { Queue, QueueOptions } from 'bullmq';
// // // import IORedis from 'ioredis';
// // // import { PrismaService } from '../../prisma.service';
// // // import { v4 as uuidv4 } from 'uuid';

// // // const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

// // // @Injectable()
// // // export class ScrapeService {
// // //   private readonly logger = new Logger(ScrapeService.name);
// // //   private queue: Queue;

// // //   constructor(private prisma: PrismaService) {
// // //     const connection = new IORedis(redisUrl);
// // //     const opts: QueueOptions = { connection };
// // //     this.queue = new Queue('scrape', opts);
// // //   }

// // //   async enqueue({ url, type }: { url: string; type: string }) {
// // //     // Idempotency key: prefer using url as job id (so duplicates won't re-enqueue)
// // //     const jobId = 'job:' + Buffer.from(url).toString('base64').slice(0, 40);

// // //     // Create job record in DB
// // //     await this.prisma.scrapeJob.create({
// // //       data: { targetUrl: url, targetType: type, status: 'queued' },
// // //     });

// // //     // Add to BullMQ queue with retries and backoff
// // //     const job = await this.queue.add(
// // //       'scrape-job',
// // //       { url, type, requestedAt: new Date().toISOString() },
// // //       {
// // //         jobId,
// // //         attempts: 4,
// // //         backoff: {
// // //           type: 'exponential',
// // //           delay: 2000,
// // //         },
// // //         removeOnComplete: true,
// // //         removeOnFail: false,
// // //       },
// // //     );

// // //     this.logger.log(`Enqueued job ${job.id} for ${url}`);
// // //     return { queued: true, jobId: job.id };
// // //   }
// // // }


// // import { Injectable } from "@nestjs/common";
// // import { PrismaService } from "../../prisma.service";

// // @Injectable()
// // export class ScrapeService {
// //   constructor(private prisma: PrismaService) {}

// //   async saveNavigation(items: any[]) {
// //     for (const item of items) {
// //       await this.prisma.navigation.upsert({
// //         where: { slug: item.href },
// //         update: { title: item.title, lastScrapedAt: new Date() },
// //         create: { title: item.title, slug: item.href, lastScrapedAt: new Date() },
// //       });
// //     }
// //   }

// //   async saveCategories(items: any[]) {
// //     for (const item of items) {
// //       await this.prisma.category.upsert({
// //         where: { slug: item.href },
// //         update: { title: item.title, lastScrapedAt: new Date() },
// //         create: { title: item.title, slug: item.href, lastScrapedAt: new Date() },
// //       });
// //     }
// //   }

// //   async saveProducts(items: any[]) {
// //     for (const p of items) {
// //       await this.prisma.product.upsert({
// //         where: { sourceId: p.sourceId },
// //         update: {
// //           title: p.title,
// //           price: p.price,
// //           imageUrl: p.imageUrl,
// //           lastScrapedAt: new Date(),
// //         },
// //         create: {
// //           sourceId: p.sourceId,
// //           title: p.title,
// //           price: p.price,
// //           currency: p.currency,
// //           imageUrl: p.imageUrl,
// //           sourceUrl: p.sourceUrl,
// //           lastScrapedAt: new Date(),
// //         },
// //       });
// //     }
// //   }

// //   async saveProductDetail(p: any) {
// //     return this.prisma.productDetail.upsert({
// //       where: { productId: p.sourceUrl }, // match with product
// //       update: {
// //         description: p.description,
// //         specs: { isbn: p.isbn },
// //         reviews: { set: p.reviews },
// //         related: { set: p.related },
// //         lastScrapedAt: new Date(),
// //       },
// //       create: {
// //         product: { connect: { sourceUrl: p.sourceUrl } },
// //         description: p.description,
// //         specs: { isbn: p.isbn },
// //         reviews: { set: p.reviews },
// //         related: { set: p.related },
// //         lastScrapedAt: new Date(),
// //       },
// //     });
// //   }
// // }


// import { Injectable } from "@nestjs/common";
// import { PrismaService } from "../../prisma.service";

// @Injectable()
// export class ScrapeService {
//   constructor(private prisma: PrismaService) {}

//   async saveNavigation(items: any[]) {
//     for (const nav of items) {
//       await this.prisma.navigation.upsert({
//         where: { slug: nav.title.toLowerCase().replace(/\s+/g, "-") },
//         update: { title: nav.title, href: nav.href },
//         create: { title: nav.title, href: nav.href, slug: nav.title.toLowerCase().replace(/\s+/g, "-") },
//       });
//     }
//     return { success: true };
//   }

//   async saveCategories(items: any[]) {
//     for (const cat of items) {
//       await this.prisma.category.upsert({
//         where: { slug: cat.title.toLowerCase().replace(/\s+/g, "-") },
//         update: { title: cat.title, href: cat.href },
//         create: { title: cat.title, href: cat.href, slug: cat.title.toLowerCase().replace(/\s+/g, "-") },
//       });
//     }
//     return { success: true };
//   }

//   async saveProducts(items: any[]) {
//     for (const p of items) {
//       await this.prisma.product.upsert({
//         where: { sourceId: p.sourceId },
//         update: { ...p },
//         create: { ...p },
//       });
//     }
//     return { success: true };
//   }

//   async saveProductDetail(product: any) {
//     const base = await this.prisma.product.upsert({
//       where: { sourceUrl: product.sourceUrl },
//       update: { title: product.title, price: product.price, imageUrl: product.imageUrl },
//       create: {
//         sourceId: product.sourceUrl.split("/").pop()!,
//         sourceUrl: product.sourceUrl,
//         title: product.title,
//         price: product.price,
//         currency: product.currency,
//         imageUrl: product.imageUrl,
//       },
//     });

//     await this.prisma.productDetail.upsert({
//       where: { productId: base.id },
//       update: { description: product.description },
//       create: { productId: base.id, description: product.description },
//     });

//     return { success: true };
//   }
// }


import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class ScrapeService {
  constructor(private prisma: PrismaService) {}

  async saveNavigation(items: any[]) {
    for (const nav of items) {
      await this.prisma.navigation.upsert({
        where: { slug: nav.title.toLowerCase().replace(/\s+/g, '-') },
        update: { title: nav.title, href: nav.href },
        create: {
          title: nav.title,
          href: nav.href,
          slug: nav.title.toLowerCase().replace(/\s+/g, '-'),
        },
      });
    }
    return { success: true };
  }

  // async saveCategories(items: any[]) {
  //   for (const cat of items) {
  //     await this.prisma.category.upsert({
  //       where: { slug: cat.title.toLowerCase().replace(/\s+/g, '-') },
  //       update: { title: cat.title, href: cat.href },
  //       create: {
  //         title: cat.title,
  //         href: cat.href,
  //         slug: cat.title.toLowerCase().replace(/\s+/g, '-'),
  //       },
  //     });
  //   }
  //   return { success: true };
  // }

//   async saveCategories(items: any[]) {
//   for (const cat of items) {
//     const slug = cat.title
//       .toLowerCase()
//       .replace(/\s+/g, "-")
//       .replace(/[^a-z0-9-]/g, ""); // sanitize

//     // await this.prisma.category.upsert({
//     //   where: { slug }, // works because slug is @unique now
//     //   update: {
//     //     title: cat.title,
//     //     lastScrapedAt: new Date(),
//     //   },
//     //   create: {
//     //     title: cat.title,
//     //     href: cat.href,
//     //     slug,
//     //     lastScrapedAt: new Date(),
//     //     navigationId: 1, // 👈 TEMP: attach to Navigation id=1, adjust if dynamic
//     //   },
//     // });
//     await this.prisma.category.upsert({
//   where: { slug }, // ✅ works after making slug unique
//   update: {
//     title: cat.title,
//     lastScrapedAt: new Date(),
//   },
//   create: {
//     title: cat.title,
//     href: cat.href,
//     slug,
//     lastScrapedAt: new Date(),
//     navigationId: 1, // or dynamic navigation id
//   },
// });

//   }

//   return { success: true };
// }

async saveCategories(items: any[]) {
  // fetch a navigation to link categories dynamically
  const navigation = await this.prisma.navigation.findFirst();

  for (const cat of items) {
    const slug = cat.title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, ""); // sanitize

    await this.prisma.category.upsert({
      where: { slug }, // ✅ works now since slug is unique
      update: {
        title: cat.title,
        lastScrapedAt: new Date(),
      },
      create: {
        title: cat.title,
        href: cat.href,
        slug,
        lastScrapedAt: new Date(),
        navigationId: navigation?.id || 1, // attach first navigation or fallback to 1
      },
    });
  }

  return { success: true };
}


//  async scrapeProductList(url: string) {
//     const products = await runProductList(url, {
//       backendUrl: 'http://localhost:4000',
//       backendApiKey: 'supersecretkey',
//     });

//     // Save products to DB
//     for (const p of products) {
//       await this.prisma.product.upsert({
//         where: { sourceId: p.sourceId },
//         update: { title: p.title, sourceUrl: p.sourceUrl },
//         create: { sourceId: p.sourceId, sourceUrl: p.sourceUrl, title: p.title },
//       });
//     }

//     return products;
//   }


  // async saveProducts(items: any[]) {
  //   for (const p of items) {
  //     await this.prisma.product.upsert({
  //       where: { sourceId: p.sourceId },
  //       update: { ...p },
  //       create: { ...p },
  //     });
  //   }
  //   return { success: true };
  // }


  async saveProducts(items: any[]) {
  for (const p of items) {
    await this.prisma.product.upsert({
      where: { sourceId: p.sourceId }, // ensures no duplicates
      update: { 
        title: p.title,
        author: p.author,
        price: p.price,
        currency: p.currency,
        imageUrl: p.imageUrl,
        lastScrapedAt: new Date()
      },
      create: { 
        sourceId: p.sourceId,
        sourceUrl: p.sourceUrl,
        title: p.title,
        author: p.author,
        price: p.price,
        currency: p.currency,
        imageUrl: p.imageUrl,
        lastScrapedAt: new Date()
      },
    });
  }
  return { success: true, total: items.length };
}



  async saveProductDetail(product: any) {
    const base = await this.prisma.product.upsert({
      where: { sourceUrl: product.sourceUrl },
      update: {
        title: product.title,
        price: product.price,
        imageUrl: product.imageUrl,
      },
      create: {
        sourceId: product.sourceUrl.split('/').pop()!,
        sourceUrl: product.sourceUrl,
        title: product.title,
        price: product.price,
        currency: product.currency,
        imageUrl: product.imageUrl,
      },
    });

    await this.prisma.productDetail.upsert({
      where: { productId: base.id },
      update: { description: product.description },
      create: { productId: base.id, description: product.description },
    });

    return { success: true };
  }
}



