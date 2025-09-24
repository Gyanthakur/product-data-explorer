// import { IsString, IsOptional } from 'class-validator';

// export class TriggerScrapeDto {
//   @IsString()
//   url: string;

//   @IsOptional()
//   @IsString()
//   type?: string; // 'navigation' | 'category' | 'product'
// }


import { IsNotEmpty, IsString, IsUrl } from 'class-validator';

export class TriggerScrapeDto {
  @IsUrl()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsNotEmpty()
  type: string; // ✅ required now
}
