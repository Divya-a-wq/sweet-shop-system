import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SweetsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: {
    name: string;
    category: string;
    priceCents: number;
    quantity: number;
  }) {
    return this.prisma.sweet.create({ data });
  }

  list() {
    return this.prisma.sweet.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async update(id: string, data: any) {
    try {
      return await this.prisma.sweet.update({ where: { id }, data });
    } catch {
      throw new NotFoundException('Sweet not found');
    }
  }

  async delete(id: string) {
    try {
      return await this.prisma.sweet.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Sweet not found');
    }
  }

  search(params: {
    name?: string;
    category?: string;
    minPriceCents?: number;
    maxPriceCents?: number;
  }) {
    const where: any = {};

    if (params.name) {
      where.name = { contains: params.name, mode: 'insensitive' };
    }

    if (params.category) {
      where.category = { contains: params.category, mode: 'insensitive' };
    }

    if (params.minPriceCents !== undefined || params.maxPriceCents !== undefined) {
      where.priceCents = {};
      if (params.minPriceCents !== undefined) where.priceCents.gte = params.minPriceCents;
      if (params.maxPriceCents !== undefined) where.priceCents.lte = params.maxPriceCents;
    }

    return this.prisma.sweet.findMany({ where, orderBy: { createdAt: 'desc' } });
  }

  async purchase(id: string, amount = 1) {
    if (amount < 1) throw new BadRequestException('Amount must be >= 1');

    const updated = await this.prisma.sweet.updateMany({
      where: { id, quantity: { gte: amount } },
      data: { quantity: { decrement: amount } },
    });

    if (updated.count === 1) {
      return this.prisma.sweet.findUnique({ where: { id } });
    }

    const exists = await this.prisma.sweet.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Sweet not found');

    throw new BadRequestException('Insufficient stock');
  }

  async restock(id: string, amount: number) {
    if (amount < 1) throw new BadRequestException('Amount must be >= 1');

    try {
      return await this.prisma.sweet.update({
        where: { id },
        data: { quantity: { increment: amount } },
      });
    } catch {
      throw new NotFoundException('Sweet not found');
    }
  }
}
