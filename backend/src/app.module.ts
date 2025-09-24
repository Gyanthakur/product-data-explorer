// // // // import { Module } from '@nestjs/common';
// // // // import { PrismaService } from './prisma.service';
// // // // import { NavigationModule } from './modules/navigation/navigation.module';
// // // // import { CategoryModule } from './modules/category/category.module';
// // // // import { ProductModule } from './modules/product/product.module';
// // // // import { ScrapeModule } from './modules/scrape/scrape.module';
// // // // import { ReviewModule } from './modules/review/review.module';
// // // // import { HistoryModule } from './modules/history/history.module';

// // // // @Module({
// // // //   imports: [
// // // //     NavigationModule,
// // // //     CategoryModule,
// // // //     ProductModule,
// // // //     ScrapeModule,
// // // //     ReviewModule,
// // // //     HistoryModule,
// // // //   ],
// // // //   providers: [PrismaService],
// // // // })
// // // // export class AppModule {}


// // // import { Module } from '@nestjs/common';
// // // import { ScrapeController } from './modules/scrape/scrape.controller';
// // // import { ScrapeService } from './modules/scrape/scrape.service';
// // // import { PrismaService } from './prisma.service';

// // // @Module({
// // //   imports: [],
// // //   controllers: [ScrapeController],
// // //   providers: [ScrapeService, PrismaService],
// // // })
// // // export class AppModule {}

// // import { Module } from '@nestjs/common';
// // import { AppController } from './app.controller';

// // @Module({
// //   imports: [],
// //   controllers: [AppController],
// //   providers: [],
// // })
// // export class AppModule {}

// import { Module } from '@nestjs/common';
// import { PrismaService } from './prisma.service';
// import { NavigationModule } from './modules/navigation/navigation.module';
// import { CategoryModule } from './modules/category/category.module';
// import { ProductModule } from './modules/product/product.module';
// import { ReviewModule } from './modules/review/review.module';
// import { ScrapeModule } from './modules/scrape/scrape.module';

// @Module({
//   imports: [
//     NavigationModule,
//     CategoryModule,
//     ProductModule,
//     ReviewModule,
//     ScrapeModule,
//   ],
//   providers: [PrismaService],
// })
// export class AppModule {}

import { Module } from '@nestjs/common';
import { NavigationModule } from './modules/navigation/navigation.module';
import { CategoryModule } from './modules/category/category.module';
import { ProductModule } from './modules/product/product.module';
import { ScrapeModule } from './modules/scrape/scrape.module';

@Module({
  imports: [
    NavigationModule,
    CategoryModule,
    ProductModule,
    ScrapeModule, // 👈 must be last so it can see others
  ],
})
export class AppModule {}
