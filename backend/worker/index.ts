// import { Worker } from 'bullmq';
// import IORedis from 'ioredis';
// import { runCrawleeRunner } from './crawlee-runner';
// import { PrismaClient } from '@prisma/client';
// import path from 'path';

// const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
// const connection = new IORedis(redisUrl);
// const prisma = new PrismaClient();

// console.log('Worker starting...');

// const worker = new Worker(
//   'scrape',
//   async (job) => {
//     console.log('Processing job', job.id, job.name, job.data);
//     const { url, type } = job.data as { url: string; type: string };

//     // mark job started in DB
//     await prisma.scrapeJob.create({
//       data: {
//         targetUrl: url,
//         targetType: type,
//         status: 'processing',
//         startedAt: new Date(),
//       },
//     });

//     try {
//       // run the runner (this should execute your crawlee scripts)
//       const result = await runCrawleeRunner({ url, type });
//       // result can include scraped items for upsert
//       console.log('Runner result', result);

//       // mark job finished
//       await prisma.scrapeJob.create({
//         data: {
//           targetUrl: url,
//           targetType: type,
//           status: 'finished',
//           startedAt: new Date(),
//           finishedAt: new Date(),
//         },
//       });

//       return result;
//     } catch (err: any) {
//       console.error('Worker error', err);
//       await prisma.scrapeJob.create({
//         data: {
//           targetUrl: url,
//           targetType: type,
//           status: 'failed',
//           startedAt: new Date(),
//           finishedAt: new Date(),
//           errorLog: String(err?.message || err),
//         },
//       });
//       throw err;
//     }
//   },
//   { connection },
// );

// worker.on('completed', (job) => {
//   console.log(`Job ${job.id} completed`);
// });

// worker.on('failed', (job, err) => {
//   console.error(`Job ${job?.id} failed:`, err?.message ?? err);
// });


import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import { runCrawleeRunner } from './crawlee-runner';
import { PrismaClient } from '@prisma/client';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
const connection = new IORedis(redisUrl, {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

const prisma = new PrismaClient();

console.log('Worker starting..');

const worker = new Worker(
  'scrape',
  async (job) => {
    console.log('Processing job', job.id, job.name, job.data);
    const { url, type } = job.data as { url: string; type: string };

    // mark job started in DB
    await prisma.scrapeJob.create({
      data: {
        targetUrl: url,
        targetType: type,
        status: 'processing',
        startedAt: new Date(),
      },
    });

    try {
      const result = await runCrawleeRunner({ url, type });
      console.log('Runner result', result);

      await prisma.scrapeJob.create({
        data: {
          targetUrl: url,
          targetType: type,
          status: 'finished',
          startedAt: new Date(),
          finishedAt: new Date(),
        },
      });

      return result;
    } catch (err: any) {
      console.error('Worker error', err);
      await prisma.scrapeJob.create({
        data: {
          targetUrl: url,
          targetType: type,
          status: 'failed',
          startedAt: new Date(),
          finishedAt: new Date(),
          errorLog: String(err?.message || err),
        },
      });
      throw err;
    }
  },
  {
    connection, // 👈 correct placement
  },
);

worker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job?.id} failed:`, err?.message ?? err);
});
