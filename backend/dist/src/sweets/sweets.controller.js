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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SweetsController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/roles.decorator");
const create_sweet_dto_1 = require("./dto/create-sweet.dto");
const purchase_dto_1 = require("./dto/purchase.dto");
const restock_dto_1 = require("./dto/restock.dto");
const update_sweet_dto_1 = require("./dto/update-sweet.dto");
const sweets_service_1 = require("./sweets.service");
let SweetsController = class SweetsController {
    sweets;
    constructor(sweets) {
        this.sweets = sweets;
    }
    create(dto) {
        return this.sweets.create(dto);
    }
    list() {
        return this.sweets.list();
    }
    search(name, category, minPriceCents, maxPriceCents) {
        return this.sweets.search({
            name,
            category,
            minPriceCents: minPriceCents ? Number(minPriceCents) : undefined,
            maxPriceCents: maxPriceCents ? Number(maxPriceCents) : undefined,
        });
    }
    update(id, dto) {
        return this.sweets.update(id, dto);
    }
    delete(id) {
        return this.sweets.delete(id);
    }
    purchase(id, dto) {
        return this.sweets.purchase(id, dto.amount ?? 1);
    }
    restock(id, dto) {
        return this.sweets.restock(id, dto.amount);
    }
};
exports.SweetsController = SweetsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_sweet_dto_1.CreateSweetDto]),
    __metadata("design:returntype", void 0)
], SweetsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SweetsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('name')),
    __param(1, (0, common_1.Query)('category')),
    __param(2, (0, common_1.Query)('minPriceCents')),
    __param(3, (0, common_1.Query)('maxPriceCents')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", void 0)
], SweetsController.prototype, "search", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_sweet_dto_1.UpdateSweetDto]),
    __metadata("design:returntype", void 0)
], SweetsController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SweetsController.prototype, "delete", null);
__decorate([
    (0, common_1.Post)(':id/purchase'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, purchase_dto_1.PurchaseDto]),
    __metadata("design:returntype", void 0)
], SweetsController.prototype, "purchase", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Post)(':id/restock'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, restock_dto_1.RestockDto]),
    __metadata("design:returntype", void 0)
], SweetsController.prototype, "restock", null);
exports.SweetsController = SweetsController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('sweets'),
    __metadata("design:paramtypes", [sweets_service_1.SweetsService])
], SweetsController);
//# sourceMappingURL=sweets.controller.js.map