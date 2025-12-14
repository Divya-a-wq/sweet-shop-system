import { CreateSweetDto } from './dto/create-sweet.dto';
import { PurchaseDto } from './dto/purchase.dto';
import { RestockDto } from './dto/restock.dto';
import { UpdateSweetDto } from './dto/update-sweet.dto';
import { SweetsService } from './sweets.service';
export declare class SweetsController {
    private readonly sweets;
    constructor(sweets: SweetsService);
    create(dto: CreateSweetDto): import("@prisma/client").Prisma.Prisma__SweetClient<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    list(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }[]>;
    search(name?: string, category?: string, minPriceCents?: string, maxPriceCents?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }[]>;
    update(id: string, dto: UpdateSweetDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }>;
    delete(id: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }>;
    purchase(id: string, dto: PurchaseDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    } | null>;
    restock(id: string, dto: RestockDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }>;
}
