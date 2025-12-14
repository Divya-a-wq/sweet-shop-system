import { BadRequestException, NotFoundException } from '@nestjs/common';
import { SweetsService } from './sweets.service';

describe('SweetsService', () => {
  const prisma = {
    sweet: {
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      updateMany: jest.fn(),
      findUnique: jest.fn(),
    },
  } as any;

  let service: SweetsService;

  beforeEach(() => {
    jest.resetAllMocks();
    service = new SweetsService(prisma);
  });

  it('purchase: decrements quantity when enough stock', async () => {
    prisma.sweet.updateMany.mockResolvedValue({ count: 1 });
    prisma.sweet.findUnique.mockResolvedValue({ id: 's1', quantity: 4 });

    const res = await service.purchase('s1', 1);

    expect(prisma.sweet.updateMany).toHaveBeenCalled();
    expect(res).toMatchObject({ id: 's1', quantity: 4 });
  });

  it('purchase: 404 when sweet missing', async () => {
    prisma.sweet.updateMany.mockResolvedValue({ count: 0 });
    prisma.sweet.findUnique.mockResolvedValue(null);

    await expect(service.purchase('missing', 1)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('purchase: 400 when insufficient stock', async () => {
    prisma.sweet.updateMany.mockResolvedValue({ count: 0 });
    prisma.sweet.findUnique.mockResolvedValue({ id: 's1', quantity: 0 });

    await expect(service.purchase('s1', 1)).rejects.toBeInstanceOf(BadRequestException);
  });

  it('restock: 400 for non-positive amount', async () => {
    await expect(service.restock('s1', 0)).rejects.toBeInstanceOf(BadRequestException);
  });
});
