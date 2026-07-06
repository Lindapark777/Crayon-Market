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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const upload_config_1 = require("../common/upload.config");
let ProductsService = class ProductsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createProductDto, sellerId) {
        return this.prisma.product.create({
            data: {
                name: createProductDto.name,
                description: createProductDto.description,
                price: createProductDto.price,
                stock: createProductDto.stock,
                sellerId: sellerId,
                categories: {
                    connect: createProductDto.categoryIds.map((id) => ({ id })),
                },
            },
        });
    }
    async findAll() {
        return this.prisma.product.findMany({
            include: {
                seller: {
                    select: { id: true, name: true },
                },
                categories: true,
            },
        });
    }
    async findOne(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: {
                seller: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                categories: true,
            },
        });
        if (!product) {
            throw new common_1.NotFoundException(`상품 ${id}가 없습니다.`);
        }
        return product;
    }
    async update(id, updateProductDto) {
        return this.prisma.product.update({
            where: { id },
            data: {
                name: updateProductDto.name,
                description: updateProductDto.description,
                price: updateProductDto.price,
                stock: updateProductDto.stock,
                ...(updateProductDto.categoryIds
                    ? {
                        categories: {
                            set: updateProductDto.categoryIds.map((cid) => ({ id: cid })),
                        },
                    }
                    : {}),
            },
        });
    }
    async remove(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
        });
        if (!product) {
            throw new common_1.NotFoundException(`상품 ${id}가 존재하지 않습니다.`);
        }
        return this.prisma.product.delete({
            where: { id },
        });
    }
    async addImage(productId, user, file) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
            select: { id: true, sellerId: true },
        });
        const image = await this.prisma.productImage.create({
            data: { productId, storedName: file.filename },
        });
        return { id: image.id, url: `${upload_config_1.UPLOAD_DIR}/${image.storedName}` };
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map