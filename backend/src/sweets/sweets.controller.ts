import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CreateSweetDto } from './dto/create-sweet.dto';
import { PurchaseDto } from './dto/purchase.dto';
import { RestockDto } from './dto/restock.dto';
import { UpdateSweetDto } from './dto/update-sweet.dto';
import { SweetsService } from './sweets.service';

@UseGuards(JwtAuthGuard)
@Controller('sweets')
export class SweetsController {
  constructor(private readonly sweets: SweetsService) {}

  @Post()
  create(@Body() dto: CreateSweetDto) {
    return this.sweets.create(dto);
  }

  @Get()
  list() {
    return this.sweets.list();
  }

  @Get('search')
  search(
    @Query('name') name?: string,
    @Query('category') category?: string,
    @Query('minPriceCents') minPriceCents?: string,
    @Query('maxPriceCents') maxPriceCents?: string,
  ) {
    return this.sweets.search({
      name,
      category,
      minPriceCents: minPriceCents ? Number(minPriceCents) : undefined,
      maxPriceCents: maxPriceCents ? Number(maxPriceCents) : undefined,
    });
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSweetDto) {
    return this.sweets.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.sweets.delete(id);
  }

  @Post(':id/purchase')
  purchase(@Param('id') id: string, @Body() dto: PurchaseDto) {
    return this.sweets.purchase(id, dto.amount ?? 1);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post(':id/restock')
  restock(@Param('id') id: string, @Body() dto: RestockDto) {
    return this.sweets.restock(id, dto.amount);
  }
}
