import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { PrismaService } from '../../prisma.service';
import { ScrapeService } from '../scrape/scrape.service';

@Module({
  controllers: [ProductController],
  providers: [ProductService, PrismaService, ScrapeService],
  exports: [ProductService],
})
export class ProductModule {}
