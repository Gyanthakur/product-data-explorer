// import { Controller, Get } from '@nestjs/common';
// import { AppService } from './app.service';

// @Controller()
// export class AppController {
//   constructor(private readonly appService: AppService) {}

//   @Get()
//   getHello(): string {
//     return this.appService.getHello();
//   }
// }


import { Controller, Get, Post, Body } from '@nestjs/common';

interface NavigationItem {
  title: string;
  href: string;
}

let navigationData: NavigationItem[] = []; // store scraped data in memory

@Controller('api')
export class AppController {
  @Post('navigation')
  saveNavigation(@Body() data: NavigationItem[]) {
    navigationData = data; // save data sent from crawler
    return { success: true, count: data.length };
  }

  @Get('navigation')
  getNavigation(): NavigationItem[] {
    return navigationData;
  }
}
