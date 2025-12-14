import { IsInt, IsOptional, Min } from 'class-validator';

export class PurchaseDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  amount?: number;
}
