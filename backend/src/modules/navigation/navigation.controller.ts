// // import { Controller, Get, Post, Param, Body } from '@nestjs/common';
// // import { NavigationService } from './navigation.service';
// // import { TriggerScrapeDto } from '../scrape/dto/trigger-scrape.dto';

// // @Controller('api/navigation')
// // export class NavigationController {
// //   constructor(private readonly navigationService: NavigationService) {}

// //   @Get()
// //   async list() {
// //     return this.navigationService.list();
// //   }

// //   @Get(':slug')
// //   async getBySlug(@Param('slug') slug: string) {
// //     return this.navigationService.findBySlug(slug);
// //   }

// //   @Post('trigger-scrape')
// //   async trigger(@Body() dto: TriggerScrapeDto) {
// //     // Trigger navigation scrape (on-demand)
// //     return this.navigationService.triggerScrape(dto);
// //   }
// // }

// import { Controller, Get } from '@nestjs/common';
// import { NavigationService } from './navigation.service';

// @Controller('api/navigation') // 👈 matches frontend call
// export class NavigationController {
//   constructor(private readonly navigationService: NavigationService) {}

//   @Get()
//   async getAllNavigation() {
//     return this.navigationService.getAll();
//   }
// }
import { Controller, Get } from '@nestjs/common';
import { NavigationService } from './navigation.service';

@Controller('api/navigation')
export class NavigationController {
  constructor(private readonly navService: NavigationService) {}

  @Get()
  async list() {
    return this.navService.getAll();
  }
}


