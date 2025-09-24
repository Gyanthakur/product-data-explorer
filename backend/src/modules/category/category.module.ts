

// import { Module } from '@nestjs/common';
// import { CategoryController } from './category.controller';
// import { CategoryService } from './category.service';
// import { PrismaService } from '../../prisma.service';

// @Module({
//   controllers: [CategoryController],
//   providers: [CategoryService, PrismaService],
// })
// export class CategoryModule {}

import { Module } from '@nestjs/common';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [CategoryController],
  providers: [CategoryService, PrismaService],
  exports: [CategoryService], // 👈 make CategoryService available to other modules
})
export class CategoryModule {}
