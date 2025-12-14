import { PrismaService } from '../prisma/prisma.service';
export declare class SweetsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: {
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
    }): import("@prisma/client").Prisma.Prisma__SweetClient<{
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
    update(id: string, data: any): Promise<{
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
    search(params: {
        name?: string;
        category?: string;
        minPriceCents?: number;
        maxPriceCents?: number;
    }): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }[]>;
    purchase(id: string, amount?: number): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    } | null>;
    restock(id: string, amount: number): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        category: string;
        priceCents: number;
        quantity: number;
        updatedAt: Date;
    }>;
}
