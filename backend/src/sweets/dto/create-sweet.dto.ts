import { IsInt, IsPositive, IsString, Min } from 'class-validator';

export class CreateSweetDto {
  @IsString()
  name!: string;

  @IsString()
  category!: string;

  @IsInt()
  @IsPositive()
  priceCents!: number;

  @IsInt()
  @Min(0)
  quantity!: number;
}
