import { IsInt, IsOptional, IsPositive, IsString, Min } from 'class-validator';

export class UpdateSweetDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsInt()
  @IsPositive()
  priceCents?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  quantity?: number;
}
