"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SweetsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SweetsService = class SweetsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(data) {
        return this.prisma.sweet.create({ data });
    }
    list() {
        return this.prisma.sweet.findMany({ orderBy: { createdAt: 'desc' } });
    }
    async update(id, data) {
        try {
            return await this.prisma.sweet.update({ where: { id }, data });
        }
        catch {
            throw new common_1.NotFoundException('Sweet not found');
        }
    }
    async delete(id) {
        try {
            return await this.prisma.sweet.delete({ where: { id } });
        }
        catch {
            throw new common_1.NotFoundException('Sweet not found');
        }
    }
    search(params) {
        const where = {};
        if (params.name) {
            where.name = { contains: params.name, mode: 'insensitive' };
        }
        if (params.category) {
            where.category = { contains: params.category, mode: 'insensitive' };
        }
        if (params.minPriceCents !== undefined || params.maxPriceCents !== undefined) {
            where.priceCents = {};
            if (params.minPriceCents !== undefined)
                where.priceCents.gte = params.minPriceCents;
            if (params.maxPriceCents !== undefined)
                where.priceCents.lte = params.maxPriceCents;
        }
        return this.prisma.sweet.findMany({ where, orderBy: { createdAt: 'desc' } });
    }
    async purchase(id, amount = 1) {
        if (amount < 1)
            throw new common_1.BadRequestException('Amount must be >= 1');
        const updated = await this.prisma.sweet.updateMany({
            where: { id, quantity: { gte: amount } },
            data: { quantity: { decrement: amount } },
        });
        if (updated.count === 1) {
            return this.prisma.sweet.findUnique({ where: { id } });
        }
        const exists = await this.prisma.sweet.findUnique({ where: { id } });
        if (!exists)
            throw new common_1.NotFoundException('Sweet not found');
        throw new common_1.BadRequestException('Insufficient stock');
    }
    async restock(id, amount) {
        if (amount < 1)
            throw new common_1.BadRequestException('Amount must be >= 1');
        try {
            return await this.prisma.sweet.update({
                where: { id },
                data: { quantity: { increment: amount } },
            });
        }
        catch {
            throw new common_1.NotFoundException('Sweet not found');
        }
    }
};
exports.SweetsService = SweetsService;
exports.SweetsService = SweetsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SweetsService);
//# sourceMappingURL=sweets.service.js.map